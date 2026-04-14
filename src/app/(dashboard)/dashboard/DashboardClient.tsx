"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import SubscriptionStatus from "@/components/SubscriptionStatus";
import PaymentTable from "@/components/PaymentTable";
import Skeleton from "@/components/ui/Skeleton";
import { getSupabaseClient } from "@/lib/supabaseClient";

interface SubscriptionData {
  plan_name: string;
  price_inr: number;
  billing_cycle: string;
  renewal_date: string;
  telegram_link: string;
  start_date: string;
  end_date: string;
}

interface PaymentData {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
  razorpay_order_id: string;
}

export default function DashboardPageClient() {
  const router = useRouter();
  const [subscription, setSubscription] = useState<SubscriptionData | null>(
    null,
  );
  const [payments, setPayments] = useState<PaymentData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const supabase = getSupabaseClient();

      // Check auth
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        router.push("/login?redirect=/dashboard");
        return;
      }

      // Fetch subscription
      const { data: subData } = await supabase
        .from("user_subscriptions")
        .select("*, subscription_plans(*)")
        .eq("user_id", session.user.id)
        .eq("status", "active")
        .single();

      if (subData) {
        setSubscription({
          plan_name: subData.subscription_plans?.name || "Unknown",
          price_inr: subData.subscription_plans?.price_inr || 0,
          billing_cycle: subData.subscription_plans?.billing_cycle || "month",
          renewal_date: subData.end_date,
          telegram_link: subData.subscription_plans?.telegram_group_link || "",
          start_date: subData.start_date,
          end_date: subData.end_date,
        });
      }

      // Fetch recent payments
      const { data: paymentsData } = await supabase
        .from("payments")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false })
        .limit(5);

      setPayments(paymentsData || []);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Failed to load dashboard data");
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div>
          <h1 className="text-3xl font-bold text-on-surface">Dashboard</h1>
          <p className="text-on-surface-muted mt-1">
            Manage your subscription and trading signals
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            {error}
            <button
              onClick={fetchDashboardData}
              className="ml-2 underline hover:no-underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Subscription Status Card */}
        {isLoading ? (
          <Skeleton variant="card" height="h-64" />
        ) : subscription ? (
          <SubscriptionStatus subscription={subscription} />
        ) : (
          <div className="p-6 bg-surface border border-primary/10 rounded-xl text-center">
            <p className="text-on-surface-muted mb-4">
              No active subscription. Upgrade now to access premium signals.
            </p>
            <button
              onClick={() => router.push("/pricing")}
              className="btn-primary"
            >
              View Plans
            </button>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card p-6 rounded-xl border border-primary/10">
            <div className="text-on-surface-muted text-sm mb-2">
              Total Signals
            </div>
            <div className="text-3xl font-bold text-primary">1,240+</div>
            <div className="text-on-surface-muted text-xs mt-2">This month</div>
          </div>

          <div className="glass-card p-6 rounded-xl border border-primary/10">
            <div className="text-on-surface-muted text-sm mb-2">Win Rate</div>
            <div className="text-3xl font-bold text-primary">87.3%</div>
            <div className="text-on-surface-muted text-xs mt-2">All time</div>
          </div>

          <div className="glass-card p-6 rounded-xl border border-primary/10">
            <div className="text-on-surface-muted text-sm mb-2">
              Active Members
            </div>
            <div className="text-3xl font-bold text-primary">2,400+</div>
            <div className="text-on-surface-muted text-xs mt-2">Community</div>
          </div>
        </div>

        {/* Recent Payments */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-on-surface">
              Recent Payments
            </h2>
            <p className="text-on-surface-muted text-sm mt-1">
              Last 5 transactions
            </p>
          </div>

          {isLoading ? (
            <Skeleton variant="table" rows={3} />
          ) : payments.length > 0 ? (
            <PaymentTable payments={payments} />
          ) : (
            <div className="p-6 bg-surface border border-primary/10 rounded-xl text-center">
              <p className="text-on-surface-muted text-sm">No payments yet.</p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => router.push("/dashboard/subscription")}
            className="p-4 bg-surface border border-primary/20 rounded-xl hover:border-primary/50 transition text-left"
          >
            <div className="font-semibold text-on-surface">
              View Subscription
            </div>
            <div className="text-on-surface-muted text-sm">
              Details & renewal
            </div>
          </button>

          <button
            onClick={() => router.push("/dashboard/billing")}
            className="p-4 bg-surface border border-primary/20 rounded-xl hover:border-primary/50 transition text-left"
          >
            <div className="font-semibold text-on-surface">Billing History</div>
            <div className="text-on-surface-muted text-sm">All payments</div>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
