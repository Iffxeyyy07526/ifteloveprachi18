"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body bg-background text-on-surface antialiased">
        <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-md">
            <h1 className="font-display font-bold text-[120px] text-primary leading-none mb-2">
              ⚠️
            </h1>
            <h2 className="font-display font-semibold text-3xl text-on-surface mb-3">
              Something went wrong
            </h2>
            <p className="text-on-surface-muted text-base mb-6">
              Our trading desk encountered an unexpected error. Don&apos;t
              worry, our support team has been notified.
            </p>

            {process.env.NODE_ENV === "development" && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-8 text-left">
                <p className="text-red-400 text-xs font-mono whitespace-pre-wrap break-words">
                  {error.message}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={reset} className="btn-primary px-8 py-3 text-sm">
                Try Again
              </button>
              <Link
                href="/"
                className="btn-ghost px-8 py-3 text-sm border border-primary/30"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
