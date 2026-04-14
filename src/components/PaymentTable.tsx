import Badge from "@/components/ui/Badge";

interface PaymentTableProps {
  payments: Array<{
    id: string;
    amount: number;
    currency: string;
    status: string;
    created_at: string;
    razorpay_order_id?: string;
  }>;
}

export default function PaymentTable({ payments }: PaymentTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "success":
        return <Badge variant="success">Completed</Badge>;
      case "pending":
        return <Badge variant="warning">Pending</Badge>;
      case "failed":
        return <Badge variant="danger">Failed</Badge>;
      default:
        return <Badge variant="neutral">{status}</Badge>;
    }
  };

  return (
    <div className="bg-surface border border-primary/10 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-primary/[0.06] border-b border-primary/10">
              <th className="text-left px-6 py-3 text-on-surface-muted text-xs font-semibold uppercase tracking-wider">
                Date
              </th>
              <th className="text-left px-6 py-3 text-on-surface-muted text-xs font-semibold uppercase tracking-wider">
                Amount
              </th>
              <th className="text-left px-6 py-3 text-on-surface-muted text-xs font-semibold uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-3 text-on-surface-muted text-xs font-semibold uppercase tracking-wider">
                Order ID
              </th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr
                key={payment.id}
                className="border-t border-primary/[0.06] hover:bg-primary/[0.02]"
              >
                <td className="px-6 py-4 text-on-surface text-sm">
                  {new Date(payment.created_at).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </td>
                <td className="px-6 py-4 text-on-surface text-sm font-semibold">
                  ₹{payment.amount.toLocaleString()}
                </td>
                <td className="px-6 py-4">{getStatusBadge(payment.status)}</td>
                <td className="px-6 py-4 text-on-surface-muted text-xs font-mono">
                  {payment.razorpay_order_id?.slice(0, 12)}...
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
