export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {/* Animated candlestick pulse */}
      <div className="flex gap-2 mb-8">
        <div
          className="w-1 rounded-full bg-primary animate-pulse"
          style={{
            height: "40px",
            animationDuration: "1.5s",
          }}
        />
        <div
          className="w-1 rounded-full bg-primary animate-pulse"
          style={{
            height: "32px",
            animationDelay: "0.2s",
            animationDuration: "1.5s",
          }}
        />
        <div
          className="w-1 rounded-full bg-primary animate-pulse"
          style={{
            height: "48px",
            animationDelay: "0.4s",
            animationDuration: "1.5s",
          }}
        />
        <div
          className="w-1 rounded-full bg-primary animate-pulse"
          style={{
            height: "36px",
            animationDelay: "0.6s",
            animationDuration: "1.5s",
          }}
        />
      </div>

      <div className="text-center">
        <h2 className="font-body text-on-surface-muted text-lg">Loading...</h2>
        <p className="text-on-surface-muted text-xs mt-2">
          Fetching market data
        </p>
      </div>
    </div>
  );
}
