interface SkeletonProps {
  variant?: "card" | "table" | "text";
  height?: string;
  rows?: number;
  className?: string;
}

export default function Skeleton({
  variant = "text",
  height = "h-4",
  rows = 1,
  className = "",
}: SkeletonProps) {
  if (variant === "card") {
    return (
      <div
        className={`${height} bg-surface rounded-lg animate-pulse border border-primary/10 ${className}`}
      />
    );
  }

  if (variant === "table") {
    return (
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="h-12 bg-surface rounded-lg animate-pulse border border-primary/10"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`${height} w-full bg-surface rounded animate-pulse ${className}`}
    />
  );
}
