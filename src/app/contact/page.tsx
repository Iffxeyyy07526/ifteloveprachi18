import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — The Capital Guru",
  description:
    "Have questions about our stock market signals or subscription plans? Contact The Capital Guru team. We respond within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-on-surface mb-4">
              Contact Us
            </h1>
            <p className="text-on-surface-muted text-lg">
              Have questions? We&apos;d love to hear from you. Send us a message
              and we&apos;ll respond within 24 hours.
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Email */}
              <div className="glass-card p-6 rounded-xl border border-primary/10">
                <h3 className="font-display font-semibold text-on-surface text-lg mb-2">
                  Email
                </h3>
                <a
                  href="mailto:support@thecapitalguru.net"
                  className="text-primary hover:underline font-medium"
                >
                  support@thecapitalguru.net
                </a>
                <p className="text-on-surface-muted text-sm mt-1">
                  We respond within 24 business hours
                </p>
              </div>

              {/* Telegram Support */}
              <div className="glass-card p-6 rounded-xl border border-primary/10">
                <h3 className="font-display font-semibold text-on-surface text-lg mb-2">
                  Telegram Support
                </h3>
                <a
                  href="https://t.me/thecapitalguru_support"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  @thecapitalguru_support
                </a>
                <p className="text-on-surface-muted text-sm mt-1">
                  Fastest way to get in touch — instant responses
                </p>
              </div>

              {/* Hours */}
              <div className="glass-card p-6 rounded-xl border border-primary/10">
                <h3 className="font-display font-semibold text-on-surface text-lg mb-2">
                  Support Hours
                </h3>
                <div className="space-y-1 text-sm text-on-surface-muted">
                  <p>Monday - Friday: 09:00 AM - 06:00 PM IST</p>
                  <p>Saturday: 10:00 AM - 03:00 PM IST</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

              {/* FAQ Link */}
              <div className="glass-card p-6 rounded-xl border border-primary/10">
                <h3 className="font-display font-semibold text-on-surface text-lg mb-2">
                  Common Issues
                </h3>
                <ul className="space-y-2 text-sm text-on-surface-muted">
                  <li>• Telegram link not received? Check spam folder</li>
                  <li>• Subscription not showing? Refresh your browser</li>
                  <li>• Payment issues? Contact support immediately</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
