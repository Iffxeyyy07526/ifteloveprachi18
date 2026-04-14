interface BadgeProps {
  variant?: "success" | "warning" | "danger" | "neutral";
  children: React.ReactNode;
  className?: string;
}

export default function Badge({
  variant = "neutral",
  children,
  className = "",
}: BadgeProps) {
  const variants = {
    success: "bg-green-500/15 text-green-400 border border-green-500/30",
    warning: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
    danger: "bg-red-500/15 text-red-400 border border-red-500/30",
    neutral: "bg-primary/15 text-primary border border-primary/30",
  };

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-1
        rounded-full text-xs font-semibold
        ${variants[variant]} ${className}
      `}
    >
      {children}
    </span>
  );
}
