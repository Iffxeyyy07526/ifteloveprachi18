"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabaseClient } from "@/lib/supabaseClient";
import type { SubscriptionPlan } from "@/types";
import PricingCard from "@/components/PricingCard";

function PricingContent() {
  const router = useRouter();
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkAuth();
    fetchPlans();
  }, []);

  const checkAuth = async () => {
    const supabase = getSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();
    setIsLoggedIn(!!session);
  };

  const fetchPlans = async () => {
    try {
      const supabase = getSupabaseClient();
      const { data } = await supabase
        .from("subscription_plans")
        .select("*")
        .eq("is_active", true)
        .order("price_inr", { ascending: true });

      setPlans(data || []);
    } catch (error) {
      console.error("Error fetching plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = (planId: string) => {
    if (!isLoggedIn) {
      router.push("/login?redirect=/pricing");
      return;
    }
    router.push(`/payment?plan_id=${planId}`);
  };

  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-on-surface">
          Choose Your Plan
        </h1>
        <p className="text-on-surface-muted text-lg">
          Get unlimited access to premium signals on any plan. Cancel anytime,
          no questions asked.
        </p>
      </div>

      {/* Pricing Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-64 bg-surface border border-primary/10 rounded-xl animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isFeatured={index === 1}
              onSelect={() => handleSelectPlan(plan.id)}
            />
          ))}
        </div>
      )}

      {/* FAQ */}
      <div className="max-w-2xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-on-surface text-center">
          Common Questions
        </h2>
        <div className="space-y-3">
          <details className="p-4 bg-surface border border-primary/10 rounded-lg open:border-primary/30 cursor-pointer">
            <summary className="font-semibold text-on-surface">
              Can I upgrade or downgrade anytime?
            </summary>
            <p className="text-on-surface-muted text-sm mt-3">
              Yes! Upgrade to a premium plan or downgrade at any time. Changes
              take effect immediately.
            </p>
          </details>
          <details className="p-4 bg-surface border border-primary/10 rounded-lg open:border-primary/30 cursor-pointer">
            <summary className="font-semibold text-on-surface">
              Is there a refund policy?
            </summary>
            <p className="text-on-surface-muted text-sm mt-3">
              Yes, 30-day money-back guarantee. If you&apos;re not satisfied,{" "}
              <Link href="/refund-policy" className="text-primary underline">
                see our full policy
              </Link>
              .
            </p>
          </details>
          <details className="p-4 bg-surface border border-primary/10 rounded-lg open:border-primary/30 cursor-pointer">
            <summary className="font-semibold text-on-surface">
              How do I receive signals?
            </summary>
            <p className="text-on-surface-muted text-sm mt-3">
              After purchase, you&apos;ll get instant access to our Telegram
              group with real-time NSE/BSE stock signals, chart analysis, and
              entry/exit points.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}

export default function PricingPageClient() {
  return (
    <Suspense
      fallback={
        <div className="text-center p-8 text-on-surface/50">Loading...</div>
      }
    >
      <PricingContent />
    </Suspense>
  );
}
