// ============================================================================
// EDUCAST TOP EDITORIAL HEADER
// College Brand, Active Session, Authenticated User Badge & Portal Controls
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AUTH_CHANGE_EVENT, mockDb } from "@/lib/db/mockDb";
import { User } from "@/lib/db/types";
import { Moon, Sun, LogIn, LogOut } from "lucide-react";

export const TopHeader: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState<boolean>(false);
  const [isAuthed, setIsAuthed] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);

    const syncHeader = () => {
      const authed = mockDb.syncAuthFromStorage();
      setIsAuthed(authed);
      setUser(authed ? mockDb.getCurrentUser() : null);
    };

    syncHeader();
    if (typeof window !== "undefined") {
      setIsDark(document.documentElement.classList.contains("dark"));
      window.addEventListener(AUTH_CHANGE_EVENT, syncHeader);
      return () => window.removeEventListener(AUTH_CHANGE_EVENT, syncHeader);
    }
  }, [pathname]);

  const toggleDarkMode = () => {
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      if (root.classList.contains("dark")) {
        root.classList.remove("dark");
        setIsDark(false);
      } else {
        root.classList.add("dark");
        setIsDark(true);
      }
    }
  };

  const handleLogout = () => {
    mockDb.logout();
    router.replace("/login");
    router.refresh();
  };

  const onLoginScreen = pathname === "/login" || pathname === "/onboarding";

  return (
    <header className="w-full border-b border-ink/10 dark:border-ink-dark/10 bg-paper dark:bg-paper-dark transition-colors sticky top-0 z-30">
      <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Brand identity */}
        <div className="flex items-center gap-2.5">
          <Link href={isAuthed ? "/" : "/login"} className="flex items-center gap-2 group">
            <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded border border-vermilion text-vermilion group-hover:bg-vermilion group-hover:text-white transition-colors">
              ED
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-tight text-ink dark:text-ink-dark leading-none">
                Educast
              </span>
              <span className="font-mono text-[9px] font-bold text-vermilion tracking-wider uppercase leading-none mt-1">
                ABESEC Ghaziabad
              </span>
            </div>
          </Link>

          <span className="text-ink-muted/40 dark:text-ink-muted-dark/40 font-mono text-xs">/</span>

          {/* Active Class or Role Badge (Hydration-Safe, Auth-Gated) */}
          <div className="font-mono text-[10px] text-ink-muted dark:text-ink-muted-dark tracking-wide">
            {!mounted ? (
              <span className="opacity-70">CSE Department · Session 2026-27</span>
            ) : !isAuthed || !user ? (
              <span className="opacity-80">CSE Department · Sign In</span>
            ) : user.role === "admin" ? (
              <span className="font-bold text-vermilion">Admin Office</span>
            ) : user.role === "faculty" ? (
              <span className="font-bold text-vermilion">
                Faculty Portal ({user.faculty_id})
              </span>
            ) : (
              <span>
                <strong className="text-ink dark:text-ink-dark">Yr {user.year}</strong> (Sem {user.semester}) · {user.section}
              </span>
            )}
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2">
          {mounted && isAuthed && !onLoginScreen && (
            <>
              <Link
                href="/login"
                className="h-8 px-2.5 rounded border border-ink/15 dark:border-ink-dark/15 flex items-center gap-1.5 font-mono text-xs text-ink dark:text-ink-dark hover:bg-paper-muted dark:hover:bg-paper-muted-dark transition-colors"
                title="Switch Student or Faculty Account"
              >
                <LogIn size={13} />
                <span className="hidden sm:inline">Switch</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="h-8 px-2.5 rounded border border-ink/15 dark:border-ink-dark/15 flex items-center gap-1.5 font-mono text-xs text-vermilion hover:bg-vermilion-light transition-colors"
                title="Sign out of Educast"
                aria-label="Sign out"
              >
                <LogOut size={13} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </>
          )}

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-8 h-8 rounded border border-ink/15 dark:border-ink-dark/15 flex items-center justify-center text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark transition-colors"
            title="Toggle light/dark theme"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>
    </header>
  );
};
