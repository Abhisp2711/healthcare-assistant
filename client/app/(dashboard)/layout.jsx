"use client";

import AuthGuard from "@/components/AuthGuard";
import DashboardShell from "@/components/DashboardShell";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function ProtectedLayout({ children }) {
  return (
    <AuthGuard>
      <div className="min-h-screen">
        <SiteHeader />
        <DashboardShell>{children}</DashboardShell>
        <SiteFooter />
      </div>
    </AuthGuard>
  );
}
