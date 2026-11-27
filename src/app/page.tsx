// ============================================================================
// EDUCAST TODAY SCREEN (Home)
// Next Up Hero + Day Strip + Tomorrow Preview Accordion + Sheet
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import { mockDb } from "@/lib/db/mockDb";
import { LectureInstance } from "@/lib/db/types";
import { NextUpHero } from "@/components/NextUpHero";
import { DayStrip } from "@/components/DayStrip";
import { LectureDetailSheet } from "@/components/LectureDetailSheet";
import { calculateNextUp, formatTimeDisplay } from "@/lib/timetable/calculator";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function TodayPage() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [lectures, setLectures] = useState<LectureInstance[]>([]);
  const [selectedLecture, setSelectedLecture] = useState<LectureInstance | null>(null);
  const [showTomorrow, setShowTomorrow] = useState<boolean>(false);
  const [tomorrowLecture, setTomorrowLecture] = useState<LectureInstance | null>(null);
  const [prefs, setPrefs] = useState(() => mockDb.getPreferences());

  const reloadData = () => {
    const todayList = mockDb.getTodayLectures();
    setLectures(todayList);
    setPrefs(mockDb.getPreferences());

    // Tomorrow's first lecture
    const tomorrowDate = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    const tomorrowList = mockDb.getTodayLectures(tomorrowDate);
    if (tomorrowList.length > 0) {
      setTomorrowLecture(tomorrowList[0]);
    }
  };

  useEffect(() => {
    setMounted(true);
    reloadData();
  }, []);

  const nextUpData = calculateNextUp(lectures, prefs.walking_hostel_min);

  return (
    <div className="w-full min-h-screen">
      {/* Pull-Down Preview for Tomorrow's First Lecture */}
      <div className="max-w-xl mx-auto px-4 pt-2">
        <button
          onClick={() => setShowTomorrow(!showTomorrow)}
          className="w-full py-1.5 px-3 rounded border border-ink/10 dark:border-ink-dark/10 bg-paper-muted/50 dark:bg-paper-muted-dark/50 flex items-center justify-between font-mono text-[11px] text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark transition-colors"
          aria-expanded={showTomorrow}
        >
          <span>{showTomorrow ? "Hide tomorrow's preview" : "Pull down for tomorrow's first lecture"}</span>
          {showTomorrow ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>

        {showTomorrow && (
          <div className="mt-1.5 p-3 rounded border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark text-xs animate-fade-in">
            <span className="font-mono text-[10px] uppercase tracking-wider text-vermilion font-bold block mb-1">
              Tomorrow&apos;s First Lecture
            </span>
            {tomorrowLecture ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-serif text-sm font-semibold text-ink dark:text-ink-dark">
                    {tomorrowLecture.subject?.name}
                  </p>
                  <p className="font-sans text-[11px] text-ink-muted dark:text-ink-muted-dark">
                    With {tomorrowLecture.faculty?.name || "Faculty"} · {tomorrowLecture.room?.code}
                  </p>
                </div>
                <div className="font-mono tabular-nums text-sm font-bold text-ink dark:text-ink-dark">
                  {formatTimeDisplay(tomorrowLecture.start_time)}
                </div>
              </div>
            ) : (
              <p className="text-ink-muted dark:text-ink-muted-dark">No lectures scheduled for tomorrow.</p>
            )}
          </div>
        )}
      </div>

      {/* Signature Element 2: Next Up Hero */}
      <NextUpHero
        data={nextUpData}
        onTapLecture={() => {
          if (nextUpData.lecture) setSelectedLecture(nextUpData.lecture);
        }}
      />

      {/* Signature Element 1: The Day Strip */}
      <DayStrip
        lectures={lectures}
        onSelectLecture={(lec) => setSelectedLecture(lec)}
        onRefresh={reloadData}
      />

      {/* Lecture Detail Bottom Sheet */}
      <LectureDetailSheet
        lecture={selectedLecture}
        onClose={() => setSelectedLecture(null)}
        onLectureUpdated={reloadData}
      />
    </div>
  );
}
