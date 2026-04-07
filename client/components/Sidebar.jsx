"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bot,
  CalendarClock,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  Syringe
} from "lucide-react";
import clsx from "clsx";
import { clearStoredAuth } from "@/lib/auth";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/prediction", label: "Prediction", icon: Syringe },
  { href: "/chatbot", label: "Chatbot", icon: Bot },
  { href: "/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/appointments", label: "Appointments", icon: CalendarClock }
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    clearStoredAuth();
    router.replace("/login");
  };

  return (
    <aside className="surface-card flex h-full flex-col justify-between p-6 lg:sticky lg:top-24">
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Smart Care
          </p>
          <h2 className="mt-2 text-2xl leading-tight">Health command center</h2>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium",
                  isActive
                    ? "bg-accent text-white shadow-soft"
                    : "text-ink hover:bg-accent/10"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="secondary-button w-full gap-2"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </button>
    </aside>
  );
}
