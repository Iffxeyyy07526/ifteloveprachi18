import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegisterPageClient from "./RegisterClient";

export const metadata: Metadata = {
  title: "Create Account — The Capital Guru",
  description:
    "Join 2,400+ profitable Indian traders. Sign up for The Capital Guru and get real-time NSE/BSE stock signals on Telegram. Start with ₹2,499/month.",
};

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-20 bg-background">
        <div className="max-w-md mx-auto px-4">
          <RegisterPageClient />
        </div>
      </main>
      <Footer />
    </>
  );
}
