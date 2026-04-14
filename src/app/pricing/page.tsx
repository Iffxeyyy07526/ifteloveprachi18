import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingPageClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Subscription Plans — Stock Market Signals India | The Capital Guru",
  description:
    "Choose your plan: Starter ₹2,499/month, Pro ₹11,999/6 months, Elite ₹19,999/year. Get NSE/BSE signals + Telegram group access. Cancel anytime.",
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <PricingPageClient />
        </div>
      </main>
      <Footer />
    </>
  );
}
