// ============================================================================
// EDUCAST SIGNATURE ELEMENT: NEXT UP HERO
// Editorial Departure Board Sentence + Depleting Linear Indicator
// ============================================================================

import React from "react";
import { NextUpHeroData } from "../lib/timetable/calculator";
import { CastStamp } from "./CastStamp";

interface NextUpHeroProps {
  data: NextUpHeroData;
  onTapLecture?: () => void;
}

export const NextUpHero: React.FC<NextUpHeroProps> = ({ data, onTapLecture }) => {
  if (!data.hasLecture || !data.lecture) {
    return (
      <section
        className="w-full border-b border-ink/10 dark:border-ink-dark/10 py-6 px-4 bg-paper dark:bg-paper-dark transition-colors"
        aria-label="Upcoming schedule status"
      >
        <div className="max-w-xl mx-auto">
          <p className="font-serif text-2xl md:text-3xl text-ink dark:text-ink-dark leading-tight tracking-tight">
            {data.headline}
          </p>
          <p className="font-sans text-sm text-ink-muted dark:text-ink-muted-dark mt-2">
            {data.subtext}
          </p>
        </div>
      </section>
    );
  }

  const { lecture, minutesRemaining, leaveByTimeStr, progressPercent, headline, subtext } = data;
  const isImminent = minutesRemaining <= 15 && minutesRemaining > 0;
  const isPastLeaveBy = data.leaveByMinutesRemaining <= 0 && minutesRemaining > 0;

  return (
    <section
      onClick={onTapLecture}
      className={`w-full border-b border-ink/10 dark:border-ink-dark/10 pt-5 pb-6 px-4 bg-paper dark:bg-paper-dark transition-colors cursor-pointer group`}
      aria-label="Next upcoming lecture"
    >
      <div className="max-w-xl mx-auto space-y-3">
        {/* Subtle Category Header */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted dark:text-ink-muted-dark font-medium">
            Next Up
          </span>

          <div className="flex items-center gap-2">
            {lecture.status !== "scheduled" && <CastStamp status={lecture.status} />}
            {isPastLeaveBy && (
              <span className="font-mono text-[11px] font-semibold text-vermilion uppercase tracking-wide">
                Leave Now
              </span>
            )}
          </div>
        </div>

        {/* The Big Editorial Departure Sentence */}
        <h1 className="font-serif text-[26px] md:text-[34px] text-ink dark:text-ink-dark leading-[1.18] tracking-tight font-normal">
          <span className="font-semibold">{lecture.subject?.name || "Lecture"}</span>.{" "}
          <span className="text-ink-muted dark:text-ink-muted-dark">
            {lecture.room?.code || "TBD"}
          </span>
          .{" "}
          {minutesRemaining > 0 ? (
            <>
              In <span className="font-mono tabular-nums font-semibold">{minutesRemaining} min</span>.{" "}
              Leave by{" "}
              <span
                className={`font-mono tabular-nums font-semibold ${
                  isPastLeaveBy ? "text-vermilion" : "text-ink dark:text-ink-dark"
                }`}
              >
                {leaveByTimeStr}
              </span>
              .
            </>
          ) : (
            <span className="text-vermilion font-medium">Happening right now.</span>
          )}
        </h1>

        {/* Depleting progress line indicator */}
        <div
          className="w-full h-[2px] bg-ink/10 dark:bg-ink-dark/10 rounded-full overflow-hidden mt-3"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full transition-all duration-700 ease-out ${
              isImminent || isPastLeaveBy ? "bg-vermilion" : "bg-ink dark:bg-ink-dark"
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Microcopy note */}
        {subtext && (
          <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark tracking-normal">
            {subtext}
          </p>
        )}
      </div>
    </section>
  );
};
