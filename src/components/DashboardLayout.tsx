"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Logo from "@/components/Logo";
import { useAuthStore } from "@/stores/auth-store";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Subscription", href: "/dashboard/subscription", icon: "💎" },
  { label: "Billing", href: "/dashboard/billing", icon: "🧾" },
  { label: "Settings", href: "/dashboard/settings", icon: "⚙️" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, loading, initialize, logout } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-on-surface-muted text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  const firstName = profile?.full_name?.split(" ")[0] || "Trader";

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-surface border-r border-primary/10 fixed inset-y-0 left-0 z-40">
        <div className="p-6">
          <Logo size="small" />
        </div>

        <nav className="flex-1 px-3 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                  ${
                    isActive
                      ? "bg-primary/15 text-primary border border-primary/30"
                      : "text-on-surface-muted hover:text-on-surface hover:bg-primary/5"
                  }
                `}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-primary/10 space-y-2">
          <div className="px-4 py-2">
            <p className="text-xs text-on-surface-muted uppercase tracking-wider">
              Logged in as
            </p>
            <p className="text-on-surface font-semibold">{firstName}</p>
          </div>
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/10 rounded transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 pt-20 lg:pt-8 px-4 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
