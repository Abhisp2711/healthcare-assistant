"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getStoredAuth } from "@/lib/auth";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const auth = getStoredAuth();

    if (!auth?.token) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }

    setIsReady(true);
  }, [pathname, router]);

  if (!isReady) {
    return <LoadingSpinner label="Checking your session..." fullscreen />;
  }

  return children;
}
