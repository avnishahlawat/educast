// ============================================================================
// EDUCAST SIGNATURE ELEMENT: THE CAST STAMP
// Physical Rubber-Stamp Animation for Cancelled / Room Changed / Moved
// ============================================================================

import React from "react";
import { LectureStatus, ChangeType } from "../lib/db/types";

interface CastStampProps {
  status: LectureStatus | ChangeType;
  className?: string;
}

export const CastStamp: React.FC<CastStampProps> = ({ status, className = "" }) => {
  if (status === "scheduled") return null;

  const stampConfig: Record<
    string,
    { label: string; borderClass: string; textClass: string; rotate: string }
  > = {
    cancelled: {
      label: "CANCELLED",
      borderClass: "border-[#E4572E]",
      textClass: "text-[#E4572E]",
      rotate: "-rotate-2",
    },
    room_changed: {
      label: "ROOM CHANGED",
      borderClass: "border-[#1B1A17] dark:border-[#EDE8DF]",
      textClass: "text-[#1B1A17] dark:text-[#EDE8DF]",
      rotate: "rotate-1",
    },
    moved: {
      label: "RESCHEDULED",
      borderClass: "border-[#E4572E]",
      textClass: "text-[#E4572E]",
      rotate: "-rotate-1",
    },
    online: {
      label: "SWITCHED ONLINE",
      borderClass: "border-[#1B1A17] dark:border-[#EDE8DF]",
      textClass: "text-[#1B1A17] dark:text-[#EDE8DF]",
      rotate: "rotate-2",
    },
    extra_class: {
      label: "EXTRA CLASS",
      borderClass: "border-[#1B1A17] dark:border-[#EDE8DF]",
      textClass: "text-[#1B1A17] dark:text-[#EDE8DF]",
      rotate: "-rotate-1",
    },
    started: {
      label: "STARTED",
      borderClass: "border-emerald-700 dark:border-emerald-400",
      textClass: "text-emerald-700 dark:text-emerald-400",
      rotate: "-rotate-1",
    },
    ended: {
      label: "CONCLUDED",
      borderClass: "border-blue-700 dark:border-blue-400",
      textClass: "text-blue-700 dark:text-blue-400",
      rotate: "rotate-1",
    },
  };

  const config = stampConfig[status] || stampConfig.room_changed;

  return (
    <div
      className={`inline-flex items-center justify-center px-2 py-0.5 border-2 rounded-sm uppercase tracking-wider font-mono text-[11px] font-bold select-none animate-stamp-in shadow-sm ${config.borderClass} ${config.textClass} ${config.rotate} ${className}`}
      style={{
        maskImage:
          "radial-gradient(circle, rgba(0,0,0,1) 85%, rgba(0,0,0,0.8) 100%)",
      }}
      aria-label={`Status: ${config.label}`}
    >
      {config.label}
    </div>
  );
};
