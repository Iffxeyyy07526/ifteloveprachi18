import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch active subscription
    const { data: subscription, error: subError } = await supabase
      .from("user_subscriptions")
      .select("*, subscription_plans(*)")
      .eq("user_id", session.user.id)
      .eq("status", "active")
      .single();

    if (subError && subError.code !== "PGRST116") throw subError;

    return NextResponse.json({
      subscription,
      days_remaining: subscription
        ? Math.max(
            0,
            Math.ceil(
              (new Date(subscription.end_date).getTime() - Date.now()) /
                (1000 * 60 * 60 * 24),
            ),
          )
        : 0,
    });
  } catch (error) {
    console.error("Subscription API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch subscription" },
      { status: 500 },
    );
  }
}
