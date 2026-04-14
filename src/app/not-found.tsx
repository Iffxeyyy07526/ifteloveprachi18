import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found | The Capital Guru",
  description:
    "The page you are looking for does not exist. Return to The Capital Guru homepage.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="font-display font-bold text-[96px] sm:text-[160px] text-primary leading-none mb-4">
          404
        </h1>
        <p className="font-display text-2xl sm:text-3xl text-on-surface mb-2">
          Page not found
        </p>
        <p className="text-on-surface-muted text-lg mb-10 leading-relaxed">
          You&apos;ve wandered into uncharted territory, trader. This signal
          doesn&apos;t exist on our platform.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="btn-primary px-8 py-4 text-base font-semibold"
          >
            Go to Homepage →
          </Link>
          <Link
            href="/dashboard"
            className="btn-ghost px-8 py-4 text-base font-semibold border border-primary/30"
          >
            Open Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
