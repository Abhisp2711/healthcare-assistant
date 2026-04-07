"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { getStoredAuth } from "@/lib/auth";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/prediction", label: "Prediction" },
  { href: "/chatbot", label: "Chatbot" },
  { href: "/doctors", label: "Doctors" },
  { href: "/appointments", label: "Appointments" }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    const syncSession = () => {
      setHasSession(Boolean(getStoredAuth()?.token));
    };

    syncSession();
    window.addEventListener("storage", syncSession);

    return () => {
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-base/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-lg font-bold text-white shadow-soft">
            AI
          </div>
          <div>
            <p className="font-heading text-lg leading-none text-ink">Smart Healthcare</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Assistant
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "text-sm font-medium transition",
                pathname === item.href ? "text-ink" : "text-muted hover:text-ink"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href={hasSession ? "/dashboard" : "/login"} className="secondary-button">
            {hasSession ? "Dashboard" : "Login"}
          </Link>
          <Link href={hasSession ? "/appointments" : "/register"} className="primary-button">
            {hasSession ? "Appointments" : "Get Started"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-ink/10 bg-white/80 text-ink lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={clsx(
          "overflow-hidden border-t border-white/60 bg-white/90 transition-[max-height] duration-300 lg:hidden",
          isOpen ? "max-h-[420px]" : "max-h-0"
        )}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={clsx(
                "rounded-2xl px-4 py-3 text-sm font-medium",
                pathname === item.href ? "bg-accent text-white" : "text-ink hover:bg-accent/10"
              )}
            >
              {item.label}
            </Link>
          ))}

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <Link
              href={hasSession ? "/dashboard" : "/login"}
              onClick={() => setIsOpen(false)}
              className="secondary-button"
            >
              {hasSession ? "Dashboard" : "Login"}
            </Link>
            <Link
              href={hasSession ? "/appointments" : "/register"}
              onClick={() => setIsOpen(false)}
              className="primary-button"
            >
              {hasSession ? "Appointments" : "Get Started"}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
