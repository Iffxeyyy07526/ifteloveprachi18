import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoginPageClient from "./LoginClient";

export const metadata: Metadata = {
  title: "Login — The Capital Guru",
  description:
    "Login to your Capital Guru account to access your stock market signals, Telegram group, and subscription dashboard.",
};

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-20 bg-background">
        <div className="max-w-md mx-auto px-4">
          <LoginPageClient />
        </div>
      </main>
      <Footer />
    </>
  );
}
