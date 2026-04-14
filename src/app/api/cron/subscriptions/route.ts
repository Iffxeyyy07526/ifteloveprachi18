import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { Resend } from "resend";

export const dynamic = "force-dynamic";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY");
  }
  return new Resend(apiKey);
}

// Verify cron secret
const verifyCronSecret = (request: NextRequest) => {
  const cronSecret = request.headers.get("authorization");
  return cronSecret === `Bearer ${process.env.CRON_SECRET}`;
};

export async function POST(request: NextRequest) {
  try {
    // Verify cron job authorization
    if (!verifyCronSecret(request)) {
      return NextResponse.json(
        { error: "Unauthorized cron request" },
        { status: 401 },
      );
    }

    const supabase = await createClient();

    // Find subscriptions expiring in 7 days, 1 day, or expired
    const now = new Date();
    const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const in1Day = new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000);

    // 7-day reminders
    const { data: expiring7day } = await supabase
      .from("user_subscriptions")
      .select("*, users(email, full_name), subscription_plans(*)")
      .lt("end_date", in7Days.toISOString())
      .gt("end_date", now.toISOString())
      .eq("status", "active");

    for (const sub of expiring7day || []) {
      await getResendClient().emails.send({
        from: "The Capital Guru <noreply@thecapitalguru.net>",
        to: sub.users?.email || "",
        subject: "Your subscription expires in 7 days! 🚨",
        html: `<div style="background: #0F0F0F; color: #e2e2e2; padding: 20px; font-family: 'Inter', sans-serif;">
          <p>${sub.users?.full_name}, your ${sub.subscription_plans?.name} subscription expires in 7 days.</p>
          <p style="color: #5DD62C; font-weight: bold;">Renew now to maintain access to premium signals and our Telegram group.</p>
        </div>`,
      });
    }

    // 1-day reminders
    const { data: expiring1day } = await supabase
      .from("user_subscriptions")
      .select("*, users(email, full_name), subscription_plans(*)")
      .lt("end_date", in1Day.toISOString())
      .gt("end_date", now.toISOString())
      .eq("status", "active");

    for (const sub of expiring1day || []) {
      await getResendClient().emails.send({
        from: "The Capital Guru <noreply@thecapitalguru.net>",
        to: sub.users?.email || "",
        subject: "⚠️ Your subscription expires TOMORROW!",
        html: `<div style="background: #0F0F0F; color: #e2e2e2; padding: 20px; font-family: 'Inter', sans-serif;">
          <p>${sub.users?.full_name}, <strong>your access expires in 24 hours!</strong></p>
          <p style="color: #dc2626;">Without renewal, you'll lose access to all signals and our Telegram group.</p>
        </div>`,
      });
    }

    // Handle expired subscriptions
    const { data: expiredSubs } = await supabase
      .from("user_subscriptions")
      .select("*, users(email, full_name)")
      .lt("end_date", now.toISOString())
      .eq("status", "active");

    // Mark as expired
    if (expiredSubs && expiredSubs.length > 0) {
      const expiredIds = expiredSubs.map((s) => s.id);
      await supabase
        .from("user_subscriptions")
        .update({ status: "expired" })
        .in("id", expiredIds);

      // Send expired emails
      for (const sub of expiredSubs) {
        await getResendClient().emails.send({
          from: "The Capital Guru <noreply@thecapitalguru.net>",
          to: sub.users?.email || "",
          subject: "Your subscription has expired",
          html: `<div style="background: #0F0F0F; color: #e2e2e2; padding: 20px; font-family: 'Inter', sans-serif;">
            <p>${sub.users?.full_name}, your subscription has expired.</p>
            <p>You've been removed from our Telegram group. Visit our pricing page to renew.</p>
          </div>`,
        });
      }
    }

    return NextResponse.json({
      success: true,
      processed: {
        day7: expiring7day?.length || 0,
        day1: expiring1day?.length || 0,
        expired: expiredSubs?.length || 0,
      },
    });
  } catch (error) {
    console.error("Cron job error:", error);
    return NextResponse.json({ error: "Cron job failed" }, { status: 500 });
  }
}
