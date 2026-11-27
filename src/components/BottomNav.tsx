// ============================================================================
// EDUCAST BOTTOM NAVIGATION BAR
// Today, Week, Calendar, Alerts, Me + Broadcast trigger for Faculty & Admin
// Hidden on Login/Onboarding screens and when unauthenticated
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Layers, Calendar as CalendarIcon, Bell, User as UserIcon, Radio } from "lucide-react";
import { AUTH_CHANGE_EVENT, mockDb } from "../lib/db/mockDb";

export const BottomNav: React.FC = () => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState<boolean>(false);
  const [isAuthed, setIsAuthed] = useState<boolean>(false);
  const [canBroadcast, setCanBroadcast] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);

    const syncNav = () => {
      const authed = mockDb.syncAuthFromStorage();
      setIsAuthed(authed);
      if (authed) {
        const user = mockDb.getCurrentUser();
        setCanBroadcast(user.role === "faculty" || user.role === "admin");
      } else {
        setCanBroadcast(false);
      }
    };

    syncNav();
    window.addEventListener(AUTH_CHANGE_EVENT, syncNav);
    return () => window.removeEventListener(AUTH_CHANGE_EVENT, syncNav);
  }, [pathname]);

  const hideNav =
    !mounted ||
    !isAuthed ||
    pathname === "/login" ||
    pathname === "/onboarding" ||
    pathname?.startsWith("/login/") ||
    pathname?.startsWith("/onboarding/");

  if (hideNav) {
    return null;
  }

  const navItems = [
    { label: "Today", href: "/", icon: Clock },
    { label: "Week", href: "/week", icon: Layers },
    { label: "Calendar", href: "/calendar", icon: CalendarIcon },
    { label: "Alerts", href: "/alerts", icon: Bell },
    { label: "Me", href: "/me", icon: UserIcon },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-paper/95 dark:bg-paper-dark/95 backdrop-blur-md border-t border-ink/10 dark:border-ink-dark/10 pb-safe"
      aria-label="Main Navigation"
    >
      <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-around relative">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center min-w-[50px] min-h-[44px] px-1.5 py-1 transition-colors select-none ${
                isActive
                  ? "text-vermilion dark:text-vermilion"
                  : "text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark"
              }`}
            >
              <Icon size={19} className="stroke-[1.6]" />
              <span className="font-sans text-[10px] font-medium mt-1">
                {item.label}
              </span>
            </Link>
          );
        })}

        {/* Broadcast shortcut button for verified Faculty / Admin */}
        {canBroadcast && (
          <Link
            href="/broadcast"
            className="absolute right-3 -top-5 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-vermilion text-white font-mono text-xs font-semibold shadow-md hover:bg-vermilion-hover transition-transform active:scale-95"
            title="Faculty Broadcast Console"
          >
            <Radio size={13} className="animate-pulse" />
            <span>Cast</span>
          </Link>
        )}
      </div>
    </nav>
  );
};
