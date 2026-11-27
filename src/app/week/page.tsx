// ============================================================================
// EDUCAST WEEK SCREEN
// Compact Weekly Timetable with Heat Shading & Expandable Day View
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import { mockDb } from "@/lib/db/mockDb";
import { LectureInstance } from "@/lib/db/types";
import { CastStamp } from "@/components/CastStamp";
import { LectureDetailSheet } from "@/components/LectureDetailSheet";
import { formatTimeDisplay } from "@/lib/timetable/calculator";
import { ChevronRight, ChevronDown, MapPin } from "lucide-react";

export default function WeekPage() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [weekData, setWeekData] = useState<Record<number, LectureInstance[]>>({});
  const [expandedDay, setExpandedDay] = useState<number>(1);
  const [selectedLecture, setSelectedLecture] = useState<LectureInstance | null>(null);

  useEffect(() => {
    setMounted(true);
    setWeekData(mockDb.getWeekLectures());
    const day = new Date().getDay();
    if (day >= 1 && day <= 5) {
      setExpandedDay(day);
    }
  }, []);

  const dayNames = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const dayAbbr = ["", "Mon", "Tue", "Wed", "Thu", "Fri"];

  const getHeatClass = (count: number) => {
    if (count === 0) return "bg-paper dark:bg-paper-dark";
    if (count <= 2) return "bg-paper-muted/30 dark:bg-paper-muted-dark/30";
    if (count === 3) return "bg-paper-muted/70 dark:bg-paper-muted-dark/70";
    return "bg-paper-muted dark:bg-paper-muted-dark border-l-2 border-l-ink/40 dark:border-l-ink-dark/40";
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-dark tracking-tight">
          Weekly Timetable
        </h1>
        <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
          Tap any day to expand lectures. Shading reflects course load.
        </p>
      </div>

      {/* Week Overview Bar (Heatmap Strip) */}
      <div className="grid grid-cols-5 gap-1.5 mb-6 p-1.5 rounded-md border border-ink/10 dark:border-ink-dark/10 bg-paper-card dark:bg-paper-card-dark">
        {[1, 2, 3, 4, 5].map((dayNum) => {
          const list = weekData[dayNum] || [];
          const isSelected = expandedDay === dayNum;

          return (
            <button
              key={dayNum}
              onClick={() => setExpandedDay(dayNum)}
              className={`p-2 rounded text-center transition-all ${
                isSelected
                  ? "bg-ink dark:bg-ink-dark text-paper dark:text-paper-dark font-bold shadow-sm"
                  : `${getHeatClass(list.length)} text-ink dark:text-ink-dark hover:opacity-80`
              }`}
            >
              <span className="font-mono text-xs block">{dayAbbr[dayNum]}</span>
              <span className="font-mono text-[10px] opacity-75 mt-0.5 block">
                {list.length} {list.length === 1 ? "class" : "classes"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Day by Day Accordion List */}
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((dayNum) => {
          const isExpanded = expandedDay === dayNum;
          const lectures = weekData[dayNum] || [];

          return (
            <div
              key={dayNum}
              className="rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark overflow-hidden transition-all"
            >
              {/* Day Header */}
              <button
                onClick={() => setExpandedDay(isExpanded ? 0 : dayNum)}
                className={`w-full p-3.5 flex items-center justify-between text-left transition-colors ${getHeatClass(
                  lectures.length
                )}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-serif text-lg font-semibold text-ink dark:text-ink-dark">
                    {dayNames[dayNum]}
                  </span>
                  <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-paper/60 dark:bg-paper-dark/60 text-ink-muted dark:text-ink-muted-dark border border-ink/10 dark:border-ink-dark/10">
                    {lectures.length} lectures
                  </span>
                </div>

                <div className="text-ink-muted dark:text-ink-muted-dark">
                  {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                </div>
              </button>

              {/* Expanded Lecture List */}
              {isExpanded && (
                <div className="p-3 border-t border-ink/10 dark:border-ink-dark/10 space-y-2 animate-fade-in">
                  {lectures.length === 0 ? (
                    <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark py-2 text-center">
                      No classes scheduled.
                    </p>
                  ) : (
                    lectures.map((lec) => (
                      <div
                        key={lec.id}
                        onClick={() => setSelectedLecture(lec)}
                        className="p-3 rounded border border-ink/10 dark:border-ink-dark/10 hover:border-ink/30 dark:hover:border-ink-dark/30 bg-paper dark:bg-paper-dark transition-all cursor-pointer flex items-center justify-between gap-3 group"
                      >
                        <div className="flex items-center gap-2.5">
                          {/* Monogram */}
                          <span className="w-7 h-7 rounded border border-ink/15 dark:border-ink-dark/15 bg-paper-muted dark:bg-paper-muted-dark flex items-center justify-center font-mono text-[11px] font-bold text-ink dark:text-ink-dark shrink-0">
                            {lec.subject?.monogram || "CL"}
                          </span>

                          <div>
                            <p className="font-serif text-sm font-semibold text-ink dark:text-ink-dark leading-snug">
                              {lec.subject?.name}
                            </p>
                            <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark flex items-center gap-2 mt-0.5">
                              <span className="font-mono flex items-center gap-1">
                                <MapPin size={11} /> {lec.room?.code}
                              </span>
                              <span>·</span>
                              <span>{lec.faculty?.name}</span>
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-mono tabular-nums text-xs font-semibold text-ink dark:text-ink-dark block">
                            {formatTimeDisplay(lec.start_time)}
                          </span>
                          <span className="font-mono tabular-nums text-[10px] text-ink-muted dark:text-ink-muted-dark block">
                            {formatTimeDisplay(lec.end_time)}
                          </span>
                          {lec.status !== "scheduled" && (
                            <div className="mt-1">
                              <CastStamp status={lec.status} />
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <LectureDetailSheet
        lecture={selectedLecture}
        onClose={() => setSelectedLecture(null)}
      />
    </div>
  );
}
