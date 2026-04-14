import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { SubscriptionPlan } from "@/types";

interface PricingCardProps {
  plan: SubscriptionPlan;
  isFeatured?: boolean;
  onSelect: () => void;
}

export default function PricingCard({
  plan,
  isFeatured = false,
  onSelect,
}: PricingCardProps) {
  const perMonth =
    plan.duration_months > 1
      ? Math.round(plan.price_inr / plan.duration_months)
      : null;

  return (
    <div
      className={`
        relative bg-surface rounded-2xl p-8 transition-all duration-300
        ${
          isFeatured
            ? "border-2 border-primary shadow-glow-xl -translate-y-2"
            : "border border-primary/15"
        }
      `}
    >
      {isFeatured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <Badge variant="success">Most Popular</Badge>
        </div>
      )}

      <h3 className="font-display font-semibold text-on-surface text-xl mb-4 mt-4">
        {plan.name}
      </h3>

      <div className="mb-6">
        <span className="font-display font-bold text-on-surface text-5xl">
          ₹{(plan.price_inr ?? 0).toLocaleString()}
        </span>
        <span className="text-on-surface-muted text-sm ml-2">
          /{plan.duration_months > 1 ? `${plan.duration_months}mo` : "month"}
        </span>
        {perMonth && (
          <p className="text-on-surface-muted text-sm mt-2">
            ₹{perMonth.toLocaleString()}/month
          </p>
        )}
      </div>

      <div className="space-y-3 mb-6 border-t border-b border-primary/10 py-6">
        <div className="flex items-center gap-2 text-on-surface text-sm">
          <span>✓</span> Unlimited signals
        </div>
        <div className="flex items-center gap-2 text-on-surface text-sm">
          <span>✓</span> Telegram group access
        </div>
        <div className="flex items-center gap-2 text-on-surface text-sm">
          <span>✓</span> Daily support
        </div>
        <div className="flex items-center gap-2 text-on-surface text-sm">
          <span>✓</span> Cancel anytime
        </div>
      </div>

      <Button
        variant={isFeatured ? "primary" : "outline"}
        className="w-full"
        onClick={onSelect}
      >
        Get Started
      </Button>
    </div>
  );
}
