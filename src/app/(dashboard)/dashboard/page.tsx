import type { Metadata } from "next";
import DashboardPageClient from "./DashboardClient";

export const metadata: Metadata = {
  title: "My Dashboard — The Capital Guru",
  description:
    "Access your active stock market signals subscription, Telegram group link, billing history, and account settings.",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return <DashboardPageClient />;
}
