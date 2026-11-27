// ============================================================================
// EDUCAST ME / PREFERENCES SCREEN
// Reminders, Quiet Hours, Skip Calculator, Walking Times & ICS Calendar Export
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import { mockDb } from "@/lib/db/mockDb";
import { User, UserPreferences, NotificationChannel, ReminderStyle } from "@/lib/db/types";
import {
  Download,
  Trash2,
  CheckCircle,
  Copy,
  LogOut,
} from "lucide-react";

export default function MePage() {
  const [user, setUser] = useState<User>(() => mockDb.getCurrentUser());
  const [prefs, setPrefs] = useState<UserPreferences>(() => mockDb.getPreferences());
  const [attendanceStats, setAttendanceStats] = useState(() => mockDb.getAttendanceStats());
  const [copyNotice, setCopyNotice] = useState(false);
  const [saveNotice, setSaveNotice] = useState(false);

  useEffect(() => {
    setUser(mockDb.getCurrentUser());
    setPrefs(mockDb.getPreferences());
    setAttendanceStats(mockDb.getAttendanceStats());
  }, []);

  const handleUpdateUser = (updates: Partial<User>) => {
    const updated = mockDb.updateUser(updates);
    setUser({ ...updated });
    triggerSaveToast();
  };

  const handleUpdatePrefs = (updates: Partial<UserPreferences>) => {
    const updated = mockDb.updatePreferences(updates);
    setPrefs({ ...updated });
    triggerSaveToast();
  };

  const triggerSaveToast = () => {
    setSaveNotice(true);
    setTimeout(() => setSaveNotice(false), 2000);
  };

  const copyIcsUrl = () => {
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}/api/calendar/ics?batch=${user.batch_id || "cse-5b"}`;
      navigator.clipboard.writeText(url);
      setCopyNotice(true);
      setTimeout(() => setCopyNotice(false), 2500);
    }
  };

  const handleExportData = () => {
    const exportPayload = {
      user,
      preferences: prefs,
      attendance: attendanceStats,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `educast-data-${user.name.toLowerCase().replace(/\s+/g, "-")}.json`;
    a.click();
  };

  const handleSignOut = () => {
    mockDb.logout();
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure? This will remove your phone registration and erase offline timetable cache.")) {
      mockDb.logout();
      if (typeof window !== "undefined") {
        localStorage.clear();
        window.location.href = "/login";
      }
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-6 space-y-6">
      {/* Title */}
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-dark tracking-tight">
          Preferences & Profile
        </h1>
        <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
          {user.name} · {user.phone} ({user.role})
        </p>
      </div>

      {saveNotice && (
        <div className="p-2.5 rounded bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-sans text-xs animate-fade-in flex items-center gap-1.5">
          <CheckCircle size={14} /> Preferences updated.
        </div>
      )}

      {/* Unique Touch: Attendance Memory & Skip Calculator */}
      <section className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark shadow-subtle">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark font-medium">
            Attendance Memory
          </span>
          <span className="font-mono text-xs text-ink-muted dark:text-ink-muted-dark">
            Target: {attendanceStats.target}%
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="font-serif text-4xl font-bold text-ink dark:text-ink-dark tabular-nums">
            {attendanceStats.percentage}%
          </span>
          <span className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark">
            ({attendanceStats.totalAttended} / {attendanceStats.totalHeld} classes attended)
          </span>
        </div>

        {/* Quiet Streak without guilt */}
        <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mb-4">
          7 days on time. Keep it up.
        </p>

        {/* Skip buffer calculator box */}
        <div className="p-3 rounded bg-paper-muted/50 dark:bg-paper-muted-dark/50 border border-ink/10 dark:border-ink-dark/10">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark font-bold block mb-1">
            Skip Calculator
          </span>
          <p className="font-sans text-xs text-ink dark:text-ink-dark leading-relaxed">
            You can still safely skip{" "}
            <span className="font-mono font-bold text-vermilion">
              {attendanceStats.maxSkippable} classes
            </span>{" "}
            without dropping below your {attendanceStats.target}% minimum threshold.
          </p>
        </div>
      </section>

      {/* Notification Channel & Reminder Cadence */}
      <section className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark space-y-4">
        <h2 className="font-serif text-lg font-semibold text-ink dark:text-ink-dark">
          Notification Rules
        </h2>

        <div>
          <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-2">
            Primary Channel
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(["whatsapp", "sms", "push"] as NotificationChannel[]).map((ch) => (
              <button
                key={ch}
                onClick={() => handleUpdateUser({ channel: ch })}
                className={`h-10 rounded border font-mono text-xs uppercase tracking-wider transition-all ${
                  user.channel === ch
                    ? "border-vermilion bg-vermilion-light text-vermilion font-bold"
                    : "border-ink/15 dark:border-ink-dark/15 text-ink dark:text-ink-dark hover:border-ink/30"
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-2">
            Reminder Cadence
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "early_bird", label: "Early Bird", desc: "T-45, T-15" },
              { id: "balanced", label: "Balanced", desc: "T-30, T-10, Now" },
              { id: "last_call", label: "Last Call", desc: "T-15, Now" },
            ].map((style) => (
              <button
                key={style.id}
                onClick={() => handleUpdateUser({ reminder_style: style.id as ReminderStyle })}
                className={`p-2 rounded border text-left transition-all ${
                  user.reminder_style === style.id
                    ? "border-vermilion bg-vermilion-light text-vermilion font-bold"
                    : "border-ink/15 dark:border-ink-dark/15 text-ink dark:text-ink-dark hover:border-ink/30"
                }`}
              >
                <span className="font-mono text-xs block">{style.label}</span>
                <span className="font-mono text-[10px] opacity-75 block">{style.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
            Hostel Walking Time (Minutes)
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={3}
              max={25}
              value={prefs.walking_hostel_min}
              onChange={(e) =>
                handleUpdatePrefs({ walking_hostel_min: parseInt(e.target.value, 10) })
              }
              className="flex-1 accent-vermilion"
            />
            <span className="font-mono tabular-nums text-sm font-bold text-ink dark:text-ink-dark w-12 text-right">
              {prefs.walking_hostel_min} min
            </span>
          </div>
          <span className="font-sans text-[11px] text-ink-muted dark:text-ink-muted-dark mt-1 block">
            Used to calculate exact &ldquo;Leave-by&rdquo; times in reminders.
          </span>
        </div>
      </section>

      {/* Quiet Hours & Silence Modes */}
      <section className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark space-y-4">
        <h2 className="font-serif text-lg font-semibold text-ink dark:text-ink-dark">
          Silence & Quiet Hours
        </h2>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-sans text-sm font-medium text-ink dark:text-ink-dark block">
              Quiet Hours
            </span>
            <span className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark">
              Silences non-critical reminders ({prefs.quiet_hours_start} to {prefs.quiet_hours_end})
            </span>
          </div>
          <input
            type="checkbox"
            checked={prefs.quiet_hours_enabled}
            onChange={(e) => handleUpdatePrefs({ quiet_hours_enabled: e.target.checked })}
            className="w-4 h-4 accent-vermilion"
          />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-ink/10 dark:border-ink-dark/10">
          <div>
            <span className="font-sans text-sm font-medium text-ink dark:text-ink-dark block">
              Exam Mode
            </span>
            <span className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark">
              Only sends exam timings and emergency venue changes
            </span>
          </div>
          <input
            type="checkbox"
            checked={prefs.exam_mode}
            onChange={(e) => handleUpdatePrefs({ exam_mode: e.target.checked })}
            className="w-4 h-4 accent-vermilion"
          />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-ink/10 dark:border-ink-dark/10">
          <div>
            <span className="font-sans text-sm font-medium text-ink dark:text-ink-dark block">
              Holiday Mode
            </span>
            <span className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark">
              Silences all recurring timetable alerts during breaks
            </span>
          </div>
          <input
            type="checkbox"
            checked={prefs.holiday_mode}
            onChange={(e) => handleUpdatePrefs({ holiday_mode: e.target.checked })}
            className="w-4 h-4 accent-vermilion"
          />
        </div>
      </section>

      {/* Calendar Subscription (ICS) */}
      <section className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark space-y-3">
        <h2 className="font-serif text-lg font-semibold text-ink dark:text-ink-dark">
          Calendar Sync
        </h2>
        <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark leading-relaxed">
          Subscribe from Google Calendar, Apple Calendar, or Outlook to keep your schedule live.
        </p>

        <button
          onClick={copyIcsUrl}
          className="w-full h-10 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper-muted dark:bg-paper-muted-dark font-mono text-xs font-semibold text-ink dark:text-ink-dark flex items-center justify-center gap-2 hover:border-ink/40 transition-colors"
        >
          <Copy size={14} />
          {copyNotice ? "ICS URL Copied to Clipboard!" : "Copy Subscribable ICS Link"}
        </button>
      </section>

      {/* Privacy, Export & Danger Zone */}
      <section className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark space-y-3">
        <h2 className="font-serif text-lg font-semibold text-ink dark:text-ink-dark">
          Privacy & Data
        </h2>

        <button
          onClick={handleExportData}
          className="w-full h-10 rounded border border-ink/15 dark:border-ink-dark/15 font-mono text-xs font-medium text-ink dark:text-ink-dark flex items-center justify-center gap-2 hover:bg-paper-muted dark:hover:bg-paper-muted-dark transition-colors"
        >
          <Download size={14} /> Download All My Data (JSON)
        </button>

        <button
          onClick={handleSignOut}
          className="w-full h-10 rounded border border-ink/20 dark:border-ink-dark/20 font-mono text-xs font-semibold text-ink dark:text-ink-dark flex items-center justify-center gap-2 hover:bg-paper-muted dark:hover:bg-paper-muted-dark transition-colors"
        >
          <LogOut size={14} /> Sign Out of Account
        </button>

        <button
          onClick={handleDeleteAccount}
          className="w-full h-10 rounded border border-red-300 dark:border-red-900/60 font-mono text-xs font-semibold text-red-700 dark:text-red-400 flex items-center justify-center gap-2 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
        >
          <Trash2 size={14} /> Delete Account & Wipe Device
        </button>
      </section>
    </div>
  );
}
