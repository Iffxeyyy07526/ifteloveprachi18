import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Manrope } from "next/font/google";
import { Toaster } from "react-hot-toast";
import FloatingTelegramButton from "@/components/FloatingTelegramButton";
import "./globals.css";

// Font imports
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thecapitalguru.net"),
  title: {
    default: "The Capital Guru — India's #1 Stock Market Signals Platform",
    template: "%s | The Capital Guru",
  },
  description:
    "Real-time NSE & BSE stock market signals delivered to your Telegram. 87.3% win rate. 2,400+ members. Plans from ₹2,499/month.",
  keywords: [
    "stock market signals India",
    "NSE trading signals",
    "BSE signals telegram",
    "intraday signals India",
    "best trading signals 2025",
    "Capital Guru signals",
    "telegram stock signals India",
    "positional trading calls",
    "option chain signals",
    "SIP mutual fund signals",
  ],
  authors: [{ name: "The Capital Guru", url: "https://thecapitalguru.net" }],
  creator: "The Capital Guru",
  robots: { index: true, follow: true },
  verification: {
    google: "bzs1fz4fAgQHW30f7nnHkVAJMxNvFZVpJVnWCxd6khc",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://thecapitalguru.net",
    siteName: "The Capital Guru",
    title: "The Capital Guru — India's #1 Stock Market Signals Platform",
    description:
      "Real-time NSE & BSE stock market signals delivered to your Telegram. 87.3% win rate. 2,400+ members. Plans from ₹2,499/month.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "The Capital Guru - India's #1 Stock Market Signals Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Capital Guru — India's #1 Stock Market Signals Platform",
    description:
      "Real-time NSE & BSE stock market signals delivered to your Telegram. 87.3% win rate. 2,400+ members.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#5DD62C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable} ${manrope.variable}`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="bzs1fz4fAgQHW30f7nnHkVAJMxNvFZVpJVnWCxd6khc"
        />
        <link rel="canonical" href="https://thecapitalguru.net" />
      </head>
      <body className="font-body bg-background text-on-surface antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#202020",
              color: "#F8F8F8",
              border: "1px solid rgba(93,214,44,0.25)",
              borderRadius: "10px",
              fontSize: "14px",
            },
            iconTheme: {
              primary: "#5DD62C",
              secondary: "#0F0F0F",
            },
          }}
        />
        {children}
        <FloatingTelegramButton />
      </body>
    </html>
  );
}
