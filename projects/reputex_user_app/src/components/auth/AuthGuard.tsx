"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user && pathname !== "/login") {
      router.replace("/login");
    }
  }, [loading, user, router, pathname]);

  // Always allow the login page to render immediately (avoid blank during initial load)
  if (pathname === "/login") return <>{children}</>;

  if (loading) return null;

  if (!user) return null;

  return <>{children}</>;
}
