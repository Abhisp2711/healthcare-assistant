"use client";

import { getStoredAuth } from "@/lib/auth";
import Sidebar from "@/components/Sidebar";

export default function DashboardShell({ children }) {
  const auth = getStoredAuth();
  const dateLabel = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[280px_1fr] lg:items-start">
        <Sidebar />

        <div className="surface-card min-h-[calc(100vh-13rem)] overflow-hidden">
          <header className="border-b border-ink/10 bg-white/70 px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                  Welcome back
                </p>
                <h1 className="mt-2 text-3xl">{auth?.user?.name || "Healthcare Explorer"}</h1>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-base px-4 py-3 text-sm text-muted">
                {dateLabel}
              </div>
            </div>
          </header>

          <main className="px-6 py-6 sm:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
