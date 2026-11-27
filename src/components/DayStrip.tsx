"use client";

// ============================================================================
// EDUCAST SIGNATURE ELEMENT: THE DAY STRIP
// Vertical Living Timetable with Real-Time Drifting Vermilion Now-Dot
// Flat Bordered Cards, Monogram Stamps & Quiet Smart Gaps
// ============================================================================

import React, { useEffect, useState } from "react";
import { LectureInstance } from "../lib/db/types";
import { CastStamp } from "./CastStamp";
import { timeStringToMinutes, calculateSmartGaps, formatTimeDisplay, SmartGap } from "../lib/timetable/calculator";
import { Clock, MapPin, UserCheck, AlertCircle } from "lucide-react";

interface DayStripProps {
  lectures: LectureInstance[];
  onSelectLecture: (lecture: LectureInstance) => void;
  onRefresh?: () => void;
}

type TimelineItem =
  | { type: "lecture"; data: LectureInstance; startMin: number; endMin: number }
  | { type: "gap"; data: SmartGap; startMin: number; endMin: number };

export const DayStrip: React.FC<DayStripProps> = ({ lectures, onSelectLecture }) => {
  // Current time in minutes from midnight, updated every 30 seconds
  const [currentMinutes, setCurrentMinutes] = useState<number>(() => {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      setCurrentMinutes(d.getHours() * 60 + d.getMinutes());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  // Compute smart gaps
  const smartGaps = calculateSmartGaps(lectures);

  const timelineItems: TimelineItem[] = [
    ...lectures.map((l) => ({
      type: "lecture" as const,
      data: l,
      startMin: timeStringToMinutes(l.start_time),
      endMin: timeStringToMinutes(l.end_time),
    })),
    ...smartGaps.map((g) => ({
      type: "gap" as const,
      data: g,
      startMin: timeStringToMinutes(g.startTime),
      endMin: timeStringToMinutes(g.endTime),
    })),
  ].sort((a, b) => a.startMin - b.startMin);

  return (
    <div className="relative w-full max-w-xl mx-auto px-4 py-6" aria-label="Today's Timetable Strip">
      {/* Vertical continuous railway schedule spine */}
      <div
        className="absolute left-[35px] top-6 bottom-6 w-[1px] bg-ink/15 dark:bg-ink-dark/15 pointer-events-none"
        aria-hidden="true"
      />

      <div className="space-y-4">
        {timelineItems.map((item, index) => {
          if (item.type === "gap") {
            const gap = item.data;
            const isCurrentGap = currentMinutes >= item.startMin && currentMinutes < item.endMin;

            return (
              <div
                key={`gap-${index}`}
                className="relative pl-12 py-2 flex items-center group transition-opacity"
              >
                {/* Gap spine node */}
                <div
                  className={`absolute left-[33px] w-[5px] h-[5px] rounded-full transition-colors ${
                    isCurrentGap
                      ? "bg-vermilion ring-2 ring-vermilion/30"
                      : "bg-ink/30 dark:bg-ink-dark/30"
                  }`}
                  aria-hidden="true"
                />

                <div className="w-full border border-dashed border-ink/20 dark:border-ink-dark/20 rounded px-3 py-2 bg-paper/40 dark:bg-paper-dark/40 flex items-center justify-between text-xs text-ink-muted dark:text-ink-muted-dark">
                  <span className="font-sans italic">{gap.suggestion}</span>
                  <span className="font-mono tabular-nums text-[11px] opacity-75">
                    {formatTimeDisplay(gap.startTime)} – {formatTimeDisplay(gap.endTime)}
                  </span>
                </div>
              </div>
            );
          }

          const lecture = item.data;
          const isPast = currentMinutes >= item.endMin;
          const isCurrent = currentMinutes >= item.startMin && currentMinutes < item.endMin;
          const isCancelled = lecture.status === "cancelled";

          return (
            <div
              key={lecture.id}
              className={`relative pl-12 transition-all duration-200 ${
                isPast ? "opacity-40" : "opacity-100"
              }`}
            >
              {/* Departure time badge sitting on the left of spine */}
              <div className="absolute left-0 top-3 w-8 text-right pr-2">
                <span className="font-mono text-[11px] tabular-nums font-semibold text-ink dark:text-ink-dark block">
                  {formatTimeDisplay(lecture.start_time)}
                </span>
                <span className="font-mono text-[9px] tabular-nums text-ink-muted dark:text-ink-muted-dark block">
                  {formatTimeDisplay(lecture.end_time)}
                </span>
              </div>

              {/* Spine Node / Now Indicator */}
              <div
                className={`absolute left-[31px] top-4 w-[9px] h-[9px] rounded-full border-2 border-paper dark:border-paper-dark transition-all ${
                  isCurrent
                    ? "bg-vermilion ring-4 ring-vermilion/20 scale-125"
                    : isPast
                    ? "bg-ink/30 dark:bg-ink-dark/30"
                    : "bg-ink dark:bg-ink-dark"
                }`}
                aria-hidden="true"
              />

              {/* Lecture Card (Flat, 1px ink border, 6px radius) */}
              <article
                onClick={() => onSelectLecture(lecture)}
                className={`w-full rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark p-3.5 transition-all cursor-pointer hover:border-ink/40 dark:hover:border-ink-dark/40 ${
                  isCurrent ? "border-l-4 border-l-vermilion" : ""
                } ${isCancelled ? "line-through-decor opacity-75" : ""}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {/* Two-letter monogram stamp */}
                    <div
                      className="w-8 h-8 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper-muted dark:bg-paper-muted-dark flex items-center justify-center font-mono text-xs font-bold text-ink dark:text-ink-dark shrink-0 select-none"
                      title={lecture.subject?.name}
                    >
                      {lecture.subject?.monogram || "CL"}
                    </div>

                    <div>
                      <h2 className="font-serif text-base font-semibold text-ink dark:text-ink-dark leading-snug">
                        {lecture.subject?.name || "Lecture"}
                      </h2>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-ink-muted dark:text-ink-muted-dark">
                        <span className="flex items-center gap-1 font-mono">
                          <MapPin size={12} className="stroke-[1.5]" />
                          {lecture.room?.code || "TBD"}
                          {lecture.building && (
                            <span className="text-[10px] opacity-70">
                              ({lecture.building.code})
                            </span>
                          )}
                        </span>

                        {lecture.faculty && (
                          <span className="font-sans">
                            {lecture.faculty.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Stamp or Attended Status */}
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    {lecture.status !== "scheduled" && (
                      <CastStamp status={lecture.status} />
                    )}

                    {lecture.attendance_status === "attended" && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400">
                        <UserCheck size={12} /> Attended
                      </span>
                    )}

                    {lecture.prof_flag_count && lecture.prof_flag_count > 0 ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-700 dark:text-amber-400">
                        <AlertCircle size={10} /> {lecture.prof_flag_count} flagged prof
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Inline Change Note or Assignment Alert */}
                {(lecture.note || lecture.assignment_pin || lecture.unit_number || lecture.topic_planned || lecture.topic_discussed) && (
                  <div className="mt-2.5 pt-2 border-t border-ink/10 dark:border-ink-dark/10 space-y-1 text-xs">
                    {(lecture.unit_number || lecture.topic_planned) && (
                      <div className="flex items-center gap-1.5 text-[11px] font-sans">
                        <span className={`inline-block w-1.5 h-1.5 rounded-full ${lecture.lecture_state === 'in_progress' ? 'bg-vermilion animate-pulse' : 'bg-ink/40 dark:bg-ink-dark/40'}`} />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-vermilion">
                          {lecture.unit_number ? `Unit ${lecture.unit_number}` : 'Lecture'}
                          {lecture.lecture_state === 'in_progress' && ' · Live Now'}
                        </span>
                        {lecture.unit_name && (
                          <span className="text-ink-muted dark:text-ink-muted-dark truncate font-medium">
                            — {lecture.unit_name}
                          </span>
                        )}
                      </div>
                    )}
                    {lecture.topic_planned && (
                      <p className="text-ink-muted dark:text-ink-muted-dark text-[11px] font-sans italic truncate">
                        Planned: {lecture.topic_planned}
                      </p>
                    )}
                    {lecture.topic_discussed && (
                      <p className="text-emerald-800 dark:text-emerald-400 text-[11px] font-sans italic truncate">
                        ✓ Covered: {lecture.topic_discussed}
                      </p>
                    )}
                    {lecture.note && (
                      <p className="text-ink-muted dark:text-ink-muted-dark text-[11px] font-sans italic truncate">
                        {lecture.note}
                      </p>
                    )}
                    {lecture.assignment_pin && (
                      <div className="flex items-center justify-between text-[11px] pt-0.5">
                        <span className="text-ink-muted dark:text-ink-muted-dark italic truncate">
                          Due: {lecture.assignment_pin.title}
                        </span>
                        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold ml-2 shrink-0">
                          Assignment
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
};
