import Button from "@/components/ui/Button";

interface SubscriptionStatusProps {
  subscription: {
    plan_name: string;
    price_inr: number;
    billing_cycle: string;
    renewal_date: string;
    telegram_link: string;
    start_date: string;
    end_date: string;
  };
}

export default function SubscriptionStatus({
  subscription,
}: SubscriptionStatusProps) {
  const startDate = new Date(subscription.start_date);
  const endDate = new Date(subscription.end_date);
  const now = new Date();
  const daysRemaining = Math.max(
    0,
    Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)),
  );
  const totalDays = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
  );
  const progressPercent =
    totalDays > 0
      ? Math.round(((totalDays - daysRemaining) / totalDays) * 100)
      : 0;

  return (
    <div className="bg-surface border border-primary/25 rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display font-bold text-2xl text-on-surface mb-2">
            {subscription.plan_name}
          </h2>
          <p className="text-on-surface-muted text-sm">
            {startDate.toLocaleDateString()} → {endDate.toLocaleDateString()}
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-primary">{daysRemaining}</div>
          <div className="text-on-surface-muted text-sm">days remaining</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-on-surface/[0.08] rounded-full mb-6">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary-container transition-all duration-500"
          style={{ width: `${Math.min(progressPercent, 100)}%` }}
        />
      </div>

      {daysRemaining <= 7 && daysRemaining > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-6 text-amber-400 text-sm">
          ⚠️ Your subscription expires in {daysRemaining} days!
        </div>
      )}

      <div className="flex gap-3">
        {subscription.telegram_link && (
          <Button
            variant="primary"
            onClick={() => window.open(subscription.telegram_link, "_blank")}
          >
            🔗 Join Telegram Group
          </Button>
        )}
        <Button
          variant="ghost"
          onClick={() =>
            navigator.clipboard.writeText(subscription.telegram_link)
          }
        >
          📋 Copy Telegram Link
        </Button>
      </div>
    </div>
  );
}
