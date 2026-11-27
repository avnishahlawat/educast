// ============================================================================
// EDUCAST OFFLINE STATUS BANNER
// Subtle non-intrusive banner indicating local cached timetable
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import { WifiOff } from "lucide-react";

export const OfflineBanner: React.FC = () => {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateStatus = () => setIsOffline(!navigator.onLine);
    updateStatus();

    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      className="w-full bg-paper-muted dark:bg-paper-muted-dark border-b border-ink/10 dark:border-ink-dark/10 py-1 px-4 text-center select-none"
      role="status"
    >
      <div className="max-w-xl mx-auto flex items-center justify-center gap-1.5 text-ink-muted dark:text-ink-muted-dark font-mono text-[11px]">
        <WifiOff size={12} className="stroke-[1.5]" />
        <span>Offline mode. Timetable is cached locally. Syncs when connected.</span>
      </div>
    </div>
  );
};
