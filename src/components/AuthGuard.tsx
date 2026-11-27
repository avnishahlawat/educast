"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AUTH_CHANGE_EVENT, mockDb } from "@/lib/db/mockDb";

const PUBLIC_ROUTES = ["/login", "/onboarding"];

/**
 * Client-side defense-in-depth guard enforcing login before viewing protected screens.
 */
export const AuthGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isAuthed, setIsAuthed] = useState(true);

  const isPublic = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname?.startsWith(`${route}/`)
  );

  useEffect(() => {
    setMounted(true);

    const verifyAuth = () => {
      const authed = mockDb.syncAuthFromStorage();
      setIsAuthed(authed);
      if (!isPublic && !authed) {
        const nextParam =
          pathname && pathname !== "/" ? `?next=${encodeURIComponent(pathname)}` : "";
        router.replace(`/login${nextParam}`);
      }
    };

    verifyAuth();
    window.addEventListener(AUTH_CHANGE_EVENT, verifyAuth);
    return () => window.removeEventListener(AUTH_CHANGE_EVENT, verifyAuth);
  }, [pathname, isPublic, router]);

  if (mounted && !isPublic && !isAuthed) {
    return (
      <div className="w-full min-h-[70vh] flex items-center justify-center px-4">
        <div className="font-mono text-xs text-ink-muted dark:text-ink-muted-dark animate-pulse">
          Redirecting to Educast Portal login...
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
