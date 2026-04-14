interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export default function Card({
  children,
  className = "",
  glow = false,
}: CardProps) {
  return (
    <div
      className={`
        bg-surface border border-primary/10 rounded-xl p-6
        transition-all duration-300
        ${glow ? "hover:border-primary/30 hover:shadow-glow-sm" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
