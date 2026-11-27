// ============================================================================
// EDUCAST LECTURE DETAIL BOTTOM SHEET
// Subject, Faculty, Room, Building, Walking Times, Attendance & Actions
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { LectureInstance } from "../lib/db/types";
import { mockDb } from "../lib/db/mockDb";
import { CastStamp } from "./CastStamp";
import {
  X,
  Clock,
  CheckCircle2,
  AlertTriangle,
  BellOff,
  Bell,
} from "lucide-react";
import { formatTimeDisplay } from "../lib/timetable/calculator";

interface LectureDetailSheetProps {
  lecture: LectureInstance | null;
  onClose: () => void;
  onLectureUpdated?: () => void;
}

export const LectureDetailSheet: React.FC<LectureDetailSheetProps> = ({
  lecture,
  onClose,
  onLectureUpdated,
}) => {
  const [attended, setAttended] = useState<boolean>(lecture?.attendance_status === "attended");
  const [lateFlagged, setLateFlagged] = useState<boolean>(false);
  const [profFlagged, setProfFlagged] = useState<boolean>(false);
  const [profFlagCount, setProfFlagCount] = useState<number>(lecture?.prof_flag_count || 0);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [isStaff, setIsStaff] = useState<boolean>(false);

  useEffect(() => {
    const user = mockDb.getCurrentUser();
    setIsStaff(user.role === "faculty" || user.role === "admin");
  }, []);

  if (!lecture) return null;

  const handleMarkAttended = () => {
    mockDb.markAttendance(lecture.id, "attended");
    setAttended(true);
    setActionNotice("Attendance recorded. Added to your streak.");
    setTimeout(() => setActionNotice(null), 3000);
    onLectureUpdated?.();
  };

  const handleRunningLate = () => {
    mockDb.flagRunningLate(lecture.id);
    setLateFlagged(true);
    setActionNotice("Notified class representative that you're en route.");
    setTimeout(() => setActionNotice(null), 3500);
    onLectureUpdated?.();
  };

  const handleFlagProf = () => {
    const res = mockDb.flagProfNotArrived(lecture.id);
    setProfFlagged(true);
    setProfFlagCount(res.flagCount);
    if (res.thresholdReached) {
      setActionNotice("2+ students flagged: Class Rep alerted to check on professor.");
    } else {
      setActionNotice("Flag registered. Once 2+ students flag, the Rep is prompted.");
    }
    setTimeout(() => setActionNotice(null), 4000);
    onLectureUpdated?.();
  };

  const handleMuteSubject = () => {
    if (lecture.subject) {
      lecture.subject.is_muted = !lecture.subject.is_muted;
      setActionNotice(
        lecture.subject.is_muted
          ? `Muted alerts for ${lecture.subject.name}.`
          : `Unmuted alerts for ${lecture.subject.name}.`
      );
      setTimeout(() => setActionNotice(null), 3000);
      onLectureUpdated?.();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px] transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-paper dark:bg-paper-dark border-t border-ink/15 dark:border-ink-dark/15 rounded-t-lg shadow-xl p-5 max-h-[90vh] overflow-y-auto animate-fade-in"
      >
        {/* Drag handle & close header */}
        <div className="flex items-center justify-between pb-3 border-b border-ink/10 dark:border-ink-dark/10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-paper-muted dark:bg-paper-muted-dark border border-ink/15 dark:border-ink-dark/15 text-ink dark:text-ink-dark">
              {lecture.subject?.monogram || "CL"}
            </span>
            <span className="font-mono text-xs text-ink-muted dark:text-ink-muted-dark">
              {lecture.subject?.code}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded border border-ink/10 dark:border-ink-dark/10 flex items-center justify-center text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark"
            aria-label="Close lecture details"
          >
            <X size={16} />
          </button>
        </div>

        {/* Title & Status */}
        <div className="pt-4 pb-3">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-serif text-2xl font-semibold text-ink dark:text-ink-dark leading-tight">
              {lecture.subject?.name}
            </h2>
            {lecture.status !== "scheduled" && <CastStamp status={lecture.status} />}
          </div>

          {lecture.note && (
            <p className="font-sans text-xs italic text-ink-muted dark:text-ink-muted-dark mt-2 p-2 bg-paper-muted dark:bg-paper-muted-dark rounded border border-ink/10 dark:border-ink-dark/10">
              {lecture.note}
            </p>
          )}
        </div>

        {/* Notice Toast */}
        {actionNotice && (
          <div className="my-2 p-2.5 rounded bg-vermilion-light border border-vermilion/30 text-vermilion font-sans text-xs font-medium animate-fade-in">
            {actionNotice}
          </div>
        )}

        {/* Core Metadata Grid */}
        <div className="grid grid-cols-2 gap-3 py-3 font-sans text-sm border-t border-b border-ink/10 dark:border-ink-dark/10 my-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block">
              Time
            </span>
            <span className="font-mono tabular-nums font-semibold text-ink dark:text-ink-dark mt-0.5 block">
              {formatTimeDisplay(lecture.start_time)} – {formatTimeDisplay(lecture.end_time)}
            </span>
          </div>

          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block">
              Room & Building
            </span>
            <span className="font-sans font-medium text-ink dark:text-ink-dark mt-0.5 block">
              {lecture.room?.code} ({lecture.building?.name || "Campus"})
            </span>
          </div>

          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block">
              Faculty
            </span>
            <span className="font-sans font-medium text-ink dark:text-ink-dark mt-0.5 block">
              {lecture.faculty?.name || "Faculty Member"}
            </span>
          </div>

          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block">
              Walking Distance
            </span>
            <span className="font-mono tabular-nums text-ink dark:text-ink-dark mt-0.5 block">
              ~{lecture.building?.default_walk_from_hostel_min || 8} min from hostel
            </span>
          </div>
        </div>

        {/* Faculty Lesson Log / Unit & Topic Details */}
        {(lecture.unit_number || lecture.topic_planned || lecture.topic_discussed || lecture.lecture_state) && (
          <div className="p-3 my-3 rounded border border-vermilion/20 bg-vermilion-light/50 dark:bg-vermilion/10 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono font-bold uppercase tracking-wider text-vermilion text-[10px] flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${lecture.lecture_state === 'in_progress' ? 'bg-vermilion animate-ping' : 'bg-vermilion'}`} />
                Faculty Lesson Log
                {lecture.lecture_state === 'in_progress' && ' (Currently Live)'}
                {lecture.lecture_state === 'concluded' && ' (Completed)'}
              </span>
              {lecture.unit_number && (
                <span className="font-mono text-[11px] font-semibold text-ink dark:text-ink-dark">
                  Unit {lecture.unit_number} {lecture.unit_name ? `· ${lecture.unit_name}` : ''}
                </span>
              )}
            </div>

            {lecture.topic_planned && (
              <div className="mt-1">
                <span className="font-mono text-[10px] uppercase text-ink-muted dark:text-ink-muted-dark block">Topic Planned:</span>
                <p className="font-sans text-ink dark:text-ink-dark font-medium">{lecture.topic_planned}</p>
              </div>
            )}

            {lecture.topic_discussed && (
              <div className="mt-2 pt-2 border-t border-vermilion/10">
                <span className="font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-400 block">Topic Discussed / Concluded Summary:</span>
                <p className="font-sans text-ink dark:text-ink-dark">{lecture.topic_discussed}</p>
              </div>
            )}
          </div>
        )}

        {/* Assignment Pin */}
        {lecture.assignment_pin && (
          <div className="p-3 my-3 rounded border border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200">
                {lecture.assignment_pin.is_exam ? "Exam Pin" : "Assignment Deadline"}
              </span>
              <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                Due {lecture.assignment_pin.due_date} ({lecture.assignment_pin.due_time || "23:59"})
              </span>
            </div>
            <p className="font-sans text-ink dark:text-ink-dark font-medium">
              {lecture.assignment_pin.title}
            </p>
            {lecture.assignment_pin.description && (
              <p className="text-ink-muted dark:text-ink-muted-dark mt-1">
                {lecture.assignment_pin.description}
              </p>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          {/* Faculty-Exclusive Direct WhatsApp Notification Trigger */}
          {isStaff && (
            <Link
              href={`/broadcast?lectureId=${encodeURIComponent(lecture.id)}&mode=notify`}
              onClick={onClose}
              className="w-full h-11 rounded bg-vermilion hover:bg-vermilion-hover text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Bell size={15} />
              Send Lecture Notification (WhatsApp)
            </Link>
          )}

          {/* Attended Button */}
          <button
            onClick={handleMarkAttended}
            disabled={attended}
            className={`w-full h-11 rounded font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              attended
                ? "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700"
                : "bg-ink dark:bg-ink-dark text-paper dark:text-paper-dark hover:opacity-90 active:scale-[0.99]"
            }`}
          >
            <CheckCircle2 size={16} />
            {attended ? "Attendance Recorded" : "Mark Attended"}
          </button>

          <div className="grid grid-cols-2 gap-2">
            {/* Running Late */}
            <button
              onClick={handleRunningLate}
              disabled={lateFlagged}
              className="h-10 rounded border border-ink/15 dark:border-ink-dark/15 font-mono text-[11px] font-medium text-ink dark:text-ink-dark flex items-center justify-center gap-1.5 hover:bg-paper-muted dark:hover:bg-paper-muted-dark transition-colors"
            >
              <Clock size={14} />
              {lateFlagged ? "Informed Rep (Late)" : "Running Late"}
            </button>

            {/* Prof Hasn't Arrived Flag */}
            <button
              onClick={handleFlagProf}
              disabled={profFlagged}
              className="h-10 rounded border border-ink/15 dark:border-ink-dark/15 font-mono text-[11px] font-medium text-ink dark:text-ink-dark flex items-center justify-center gap-1.5 hover:bg-paper-muted dark:hover:bg-paper-muted-dark transition-colors"
            >
              <AlertTriangle size={14} className="text-amber-600" />
              {profFlagged ? `Flagged (${profFlagCount})` : "Prof Not Arrived"}
            </button>
          </div>

          {/* Mute Subject Alert */}
          <button
            onClick={handleMuteSubject}
            className="w-full py-2 font-mono text-[11px] text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark flex items-center justify-center gap-1.5 transition-colors"
          >
            <BellOff size={13} />
            {lecture.subject?.is_muted
              ? `Unmute ${lecture.subject?.name} reminders`
              : `Mute reminders for this subject`}
          </button>
        </div>
      </div>
    </div>
  );
};
