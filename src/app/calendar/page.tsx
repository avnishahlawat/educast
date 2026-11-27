// ============================================================================
// EDUCAST ACADEMIC CALENDAR & SYLLABUS TRACKER
// Session 2026-27 · Odd Semester (Aug 1 – Dec 31, 2026)
// Month Grid with Accurate Day-of-Week Offsets + Real-Time Status + By-Subject View
// Weekends (Sat/Sun) strictly College Off
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import { mockDb } from "@/lib/db/mockDb";
import {
  CalendarDayInfo,
  LectureInstance,
  TopicLogEntry,
  User,
  SubjectSemesterReport,
} from "@/lib/db/types";
import { formatTimeDisplay } from "@/lib/timetable/calculator";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Shield,
  BookOpen,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  AlertCircle,
  Plus,
  Trash2,
  ListFilter,
  Layers,
  GraduationCap,
} from "lucide-react";

export default function CalendarPage() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // View mode: "calendar" (monthly grid) or "subject" (per-subject timeline)
  const [viewMode, setViewMode] = useState<"calendar" | "subject">("calendar");

  // Live Date
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const initialMonth = Math.min(12, Math.max(8, now.getMonth() + 1));

  // Calendar state
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(initialMonth); // Defaults to current month (e.g. Nov 2026)
  const [calendarDays, setCalendarDays] = useState<CalendarDayInfo[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [dayLectures, setDayLectures] = useState<LectureInstance[]>([]);
  const [topicLogs, setTopicLogs] = useState<TopicLogEntry[]>([]);

  // Subject view state
  const [availableSubjects, setAvailableSubjects] = useState<{ id: string; code: string; name: string; monogram: string }[]>([]);
  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>("BCS501");
  const [subjectReport, setSubjectReport] = useState<SubjectSemesterReport | null>(null);
  const [subjectFilter, setSubjectFilter] = useState<"all" | "conducted" | "upcoming">("all");

  // Admin holiday form
  const [holidayReasonInput, setHolidayReasonInput] = useState<string>("");
  const [showHolidayPrompt, setShowHolidayPrompt] = useState<boolean>(false);

  // Teacher lesson log form
  const [editingLectureId, setEditingLectureId] = useState<string | null>(null);
  const [editingLectureDate, setEditingLectureDate] = useState<string | null>(null);
  const [logUnitNumber, setLogUnitNumber] = useState<string>("Unit 1");
  const [logUnitName, setLogUnitName] = useState<string>("");
  const [logTopicTaught, setLogTopicTaught] = useState<string>("");

  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const monthNames = [
    "",
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const reloadCalendarData = (m: number, dateToSelect?: string) => {
    const days = mockDb.getCalendarDays(currentYear, m);
    setCalendarDays(days);

    const target = dateToSelect || (days.length > 0 ? days[0].date : `${currentYear}-${String(m).padStart(2, "0")}-01`);
    setSelectedDate(target);

    const lecs = mockDb.getTodayLectures(target);
    setDayLectures(lecs);

    const logs = mockDb.getTopicLogsForDate(target);
    setTopicLogs(logs);
  };

  const reloadSubjectData = (subCode: string) => {
    const report = mockDb.getSubjectSemesterReport(subCode);
    setSubjectReport(report);
  };

  useEffect(() => {
    setMounted(true);
    const user = mockDb.getCurrentUser();
    setCurrentUser(user);

    // Load available subjects for this section
    const subjects = mockDb.getSectionDistinctSubjects(user.section || "CSE-15");
    setAvailableSubjects(subjects);

    // Initial calendar load with current live month & date
    reloadCalendarData(initialMonth, todayStr);

    // Initial subject report
    const initialSubCode = subjects.length > 0 ? subjects[0].code : "BCS501";
    setSelectedSubjectCode(initialSubCode);
    reloadSubjectData(initialSubCode);
  }, []);

  const handleSelectDate = (dateStr: string) => {
    setSelectedDate(dateStr);
    const lecs = mockDb.getTodayLectures(dateStr);
    setDayLectures(lecs);
    const logs = mockDb.getTopicLogsForDate(dateStr);
    setTopicLogs(logs);
    setEditingLectureId(null);
  };

  const handlePrevMonth = () => {
    if (currentMonth > 8) {
      const nextM = currentMonth - 1;
      setCurrentMonth(nextM);
      reloadCalendarData(nextM);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth < 12) {
      const nextM = currentMonth + 1;
      setCurrentMonth(nextM);
      reloadCalendarData(nextM);
    }
  };

  const handleToggleHoliday = () => {
    try {
      const res = mockDb.toggleHoliday(selectedDate, holidayReasonInput || undefined);
      setFeedbackNotice(
        res.isHoliday
          ? `Marked ${selectedDate} as Holiday: ${res.reason}`
          : `Removed holiday status for ${selectedDate}. Regular classes restored.`
      );
      setShowHolidayPrompt(false);
      setHolidayReasonInput("");
      reloadCalendarData(currentMonth, selectedDate);
      if (subjectReport) reloadSubjectData(selectedSubjectCode);
      setTimeout(() => setFeedbackNotice(null), 4000);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  const handleSaveTopicLog = (dateForLog: string, lectureId: string) => {
    if (!logTopicTaught.trim()) {
      alert("Please enter the topic taught.");
      return;
    }

    try {
      mockDb.logLectureTopic(dateForLog, lectureId, logUnitNumber, logUnitName, logTopicTaught);
      setFeedbackNotice(`Topic log recorded for ${dateForLog}!`);
      setEditingLectureId(null);
      setEditingLectureDate(null);
      setLogTopicTaught("");
      reloadCalendarData(currentMonth, selectedDate);
      if (selectedSubjectCode) reloadSubjectData(selectedSubjectCode);
      setTimeout(() => setFeedbackNotice(null), 4000);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  if (!mounted || !currentUser) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-16 text-center font-mono text-xs text-ink-muted">
        Loading Academic Timetable & Calendar...
      </div>
    );
  }

  const isStaff = currentUser.role === "faculty" || currentUser.role === "admin";
  const selectedDayInfo = calendarDays.find((d) => d.date === selectedDate);
  const isWeekend = selectedDayInfo?.isWeekend;
  const isHoliday = selectedDayInfo?.isHoliday;

  // Month Grid Offset Math:
  // Headers are: [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
  // 0 = Sun -> offset 6
  // 1 = Mon -> offset 0
  // 2 = Tue -> offset 1
  // 3 = Wed -> offset 2
  // 4 = Thu -> offset 3
  // 5 = Fri -> offset 4
  // 6 = Sat -> offset 5
  const firstDayOfMonth = new Date(currentYear, currentMonth - 1, 1).getDay();
  const startOffset = (firstDayOfMonth + 6) % 7;

  // Filtered Subject Lectures
  const filteredSubjectLectures = subjectReport
    ? subjectReport.lectures.filter((lec) => {
        if (subjectFilter === "conducted") return lec.isConducted;
        if (subjectFilter === "upcoming") return !lec.isConducted;
        return true;
      })
    : [];

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-6 space-y-5">
      {/* Editorial Header */}
      <div className="flex items-start justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-vermilion font-bold block mb-1">
            Session 2026-27 · Odd Semester
          </span>
          <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-dark tracking-tight">
            Academic Schedule
          </h1>
          <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-0.5">
            Living calendar, syllabus tracking & lecture conduct records.
          </p>
        </div>

        <span className="font-mono text-xs px-2.5 py-1 rounded border border-ink/15 dark:border-ink-dark/15 text-ink dark:text-ink-dark bg-paper-card dark:bg-paper-card-dark font-medium">
          {currentUser.section || "CSE-15"}
        </span>
      </div>

      {/* View Switcher: Monthly Calendar vs By Subject */}
      <div className="flex items-center gap-1 p-1 bg-paper-muted/80 dark:bg-paper-muted-dark/80 rounded-lg border border-ink/10 dark:border-ink-dark/10">
        <button
          onClick={() => setViewMode("calendar")}
          className={`flex-1 py-1.5 px-3 rounded font-mono text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
            viewMode === "calendar"
              ? "bg-paper dark:bg-paper-dark text-ink dark:text-ink-dark shadow-sm border border-ink/10"
              : "text-ink-muted dark:text-ink-muted-dark hover:text-ink"
          }`}
        >
          <CalendarIcon size={14} />
          Monthly Calendar
        </button>
        <button
          onClick={() => {
            setViewMode("subject");
            if (availableSubjects.length > 0 && !subjectReport) {
              reloadSubjectData(selectedSubjectCode);
            }
          }}
          className={`flex-1 py-1.5 px-3 rounded font-mono text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
            viewMode === "subject"
              ? "bg-paper dark:bg-paper-dark text-ink dark:text-ink-dark shadow-sm border border-ink/10"
              : "text-ink-muted dark:text-ink-muted-dark hover:text-ink"
          }`}
        >
          <BookOpen size={14} />
          By Subject View
        </button>
      </div>

      {/* Notice Toast */}
      {feedbackNotice && (
        <div className="p-3 rounded bg-vermilion-light border border-vermilion/30 text-vermilion font-sans text-xs font-medium animate-fade-in">
          {feedbackNotice}
        </div>
      )}

      {/* ==================================================================== */}
      {/* VIEW MODE 1: MONTHLY CALENDAR GRID */}
      {/* ==================================================================== */}
      {viewMode === "calendar" && (
        <div className="space-y-5 animate-fade-in">
          {/* Month Navigation Bar */}
          <div className="flex items-center justify-between p-2 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark">
            <button
              onClick={handlePrevMonth}
              disabled={currentMonth <= 8}
              className="p-1.5 rounded hover:bg-paper-muted dark:hover:bg-paper-muted-dark disabled:opacity-30 disabled:pointer-events-none text-ink dark:text-ink-dark"
              aria-label="Previous Month"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="text-center">
              <span className="font-serif text-lg font-bold text-ink dark:text-ink-dark">
                {monthNames[currentMonth]} {currentYear}
              </span>
            </div>

            <button
              onClick={handleNextMonth}
              disabled={currentMonth >= 12}
              className="p-1.5 rounded hover:bg-paper-muted dark:hover:bg-paper-muted-dark disabled:opacity-30 disabled:pointer-events-none text-ink dark:text-ink-dark"
              aria-label="Next Month"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Calendar Grid (Mon to Sun) */}
          <div className="rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark p-3 overflow-hidden shadow-subtle">
            {/* Weekday headers: Mon through Sun */}
            <div className="grid grid-cols-7 gap-1 text-center font-mono text-[11px] font-semibold text-ink-muted dark:text-ink-muted-dark pb-2 border-b border-ink/10 dark:border-ink-dark/10">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span className="text-red-600 dark:text-red-400">Sat</span>
              <span className="text-red-600 dark:text-red-400">Sun</span>
            </div>

            {/* Day Cells with Leading Offset */}
            <div className="grid grid-cols-7 gap-1 pt-2">
              {/* Empty placeholder cells for weekday offset */}
              {Array.from({ length: startOffset }).map((_, idx) => (
                <div
                  key={`pad-${idx}`}
                  className="min-h-[52px] rounded border border-transparent opacity-0 pointer-events-none"
                  aria-hidden="true"
                />
              ))}

              {calendarDays.map((day) => {
                const isSelected = day.date === selectedDate;
                const isToday = day.date === todayStr;
                const dayNum = parseInt(day.date.split("-")[2], 10);

                return (
                  <button
                    key={day.date}
                    onClick={() => handleSelectDate(day.date)}
                    className={`min-h-[52px] p-1 rounded flex flex-col justify-between text-left transition-all relative border ${
                      isSelected
                        ? "border-vermilion ring-2 ring-vermilion/20 bg-vermilion-light/40 dark:bg-vermilion/10 font-bold"
                        : isToday
                        ? "border-ink/40 dark:border-ink-dark/40 bg-amber-50/40 dark:bg-amber-950/20"
                        : day.isHoliday
                        ? "border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20"
                        : day.isWeekend
                        ? "border-transparent bg-paper-muted/30 dark:bg-paper-muted-dark/30 opacity-70"
                        : "border-ink/10 dark:border-ink-dark/10 hover:border-ink/30 bg-paper dark:bg-paper-dark"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          day.isWeekend
                            ? "text-red-600 dark:text-red-400 font-semibold"
                            : isToday
                            ? "text-vermilion font-bold"
                            : "text-ink dark:text-ink-dark"
                        }`}
                      >
                        {dayNum}
                      </span>

                      {isToday && (
                        <span className="w-1.5 h-1.5 rounded-full bg-vermilion" title="Today" />
                      )}

                      {day.isHoliday && !isToday && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400" />
                      )}
                    </div>

                    {/* Day status badge */}
                    <div className="mt-0.5 truncate w-full">
                      {day.isHoliday ? (
                        <span className="font-mono text-[9px] text-amber-800 dark:text-amber-300 block truncate leading-tight font-medium">
                          Holiday
                        </span>
                      ) : day.isWeekend ? (
                        <span className="font-mono text-[9px] text-red-600/80 dark:text-red-400/80 block truncate font-medium">
                          Off
                        </span>
                      ) : (
                        <span className="font-mono text-[9px] text-ink-muted dark:text-ink-muted-dark block tabular-nums">
                          {day.lecturesCount} cls
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Day Inspector */}
          <div className="rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark p-4 space-y-4 shadow-subtle animate-fade-in">
            {/* Date Title & State Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-ink/10 dark:border-ink-dark/10">
              <div>
                <span className="font-mono text-[10px] uppercase text-ink-muted dark:text-ink-muted-dark block">
                  {selectedDate === todayStr ? "Today's Schedule" : "Selected Day Overview"}
                </span>
                <h2 className="font-serif text-xl font-bold text-ink dark:text-ink-dark">
                  {new Date(selectedDate + "T12:00:00").toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {isHoliday ? (
                  <span className="px-2.5 py-1 rounded bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 font-mono text-xs font-semibold">
                    Holiday: {selectedDayInfo?.holidayReason}
                  </span>
                ) : isWeekend ? (
                  <span className="px-2.5 py-1 rounded bg-paper-muted dark:bg-paper-muted-dark border border-ink/10 text-red-600 dark:text-red-400 font-mono text-xs font-semibold">
                    College Weekend (Off)
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-300 text-emerald-800 dark:text-emerald-300 font-mono text-xs font-semibold">
                    Working Day ({dayLectures.length} Lectures)
                  </span>
                )}

                {/* Admin Holiday Toggle Button */}
                {isStaff && (
                  <button
                    onClick={() => {
                      if (isHoliday) {
                        handleToggleHoliday();
                      } else {
                        setShowHolidayPrompt(!showHolidayPrompt);
                      }
                    }}
                    className="px-2.5 py-1 rounded border border-ink/20 dark:border-ink-dark/20 text-xs font-mono font-medium hover:bg-paper-muted transition-colors shrink-0"
                  >
                    {isHoliday ? "Remove Holiday" : "Declare Holiday"}
                  </button>
                )}
              </div>
            </div>

            {/* Admin Declare Holiday Prompt */}
            {showHolidayPrompt && !isHoliday && (
              <div className="p-3 rounded bg-paper-muted/80 dark:bg-paper-muted-dark/80 border border-ink/15 space-y-2 animate-fade-in text-xs">
                <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block font-semibold">
                  Declare Campus Holiday for {selectedDate}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={holidayReasonInput}
                    onChange={(e) => setHolidayReasonInput(e.target.value)}
                    placeholder="e.g. Founder's Day / Campus Event"
                    className="flex-1 h-9 px-3 rounded border border-ink/20 bg-paper dark:bg-paper-dark font-mono text-xs outline-none"
                  />
                  <button
                    onClick={handleToggleHoliday}
                    className="px-3 h-9 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase hover:bg-vermilion-hover"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            )}

            {/* Lectures List for Selected Date */}
            {isWeekend || isHoliday ? (
              <div className="p-8 text-center border border-dashed border-ink/15 dark:border-ink-dark/15 rounded-md">
                <p className="font-serif text-base font-medium text-ink dark:text-ink-dark">
                  {isHoliday
                    ? `Campus Holiday: ${selectedDayInfo?.holidayReason || "Official Holiday"}`
                    : "No lectures scheduled on Saturday & Sunday."}
                </p>
                <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
                  {isHoliday ? "All scheduled periods suspended." : "College campus is closed for weekend."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block font-bold">
                  Class Schedule & Lesson Records ({currentUser.section})
                </span>

                {dayLectures.map((lec) => {
                  const log = topicLogs.find((tl) => tl.lecture_id === lec.id);
                  const isEditing = editingLectureId === lec.id;
                  const isConcluded = lec.lecture_state === "concluded";
                  const isLive = lec.lecture_state === "in_progress";

                  return (
                    <div
                      key={lec.id}
                      className="p-3 rounded border border-ink/15 dark:border-ink-dark/15 bg-paper dark:bg-paper-dark space-y-2 transition-all hover:border-ink/30"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <div className="w-8 h-8 rounded border border-ink/15 bg-paper-muted dark:bg-paper-muted-dark flex items-center justify-center font-mono text-xs font-bold shrink-0">
                            {lec.subject?.monogram || "CL"}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-serif text-sm font-semibold text-ink dark:text-ink-dark">
                                {lec.subject?.name}
                              </h3>
                              {/* Status Badge */}
                              {isLive ? (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-vermilion text-white animate-pulse">
                                  Live Now
                                </span>
                              ) : isConcluded ? (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                  <CheckCircle2 size={10} /> Conducted
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono text-ink-muted bg-paper-muted border border-ink/10">
                                  <Clock size={10} /> Upcoming
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-ink-muted dark:text-ink-muted-dark mt-0.5">
                              <span className="tabular-nums">
                                {formatTimeDisplay(lec.start_time)} – {formatTimeDisplay(lec.end_time)}
                              </span>
                              <span>{lec.room?.code}</span>
                              <span>{lec.faculty?.name}</span>
                            </div>
                          </div>
                        </div>

                        {/* Teacher Action: Log Topic Taught */}
                        {isStaff && (
                          <button
                            onClick={() => {
                              if (isEditing) {
                                setEditingLectureId(null);
                                setEditingLectureDate(null);
                              } else {
                                setEditingLectureId(lec.id);
                                setEditingLectureDate(selectedDate);
                                setLogUnitNumber(lec.unit_number || "Unit 1");
                                setLogUnitName(lec.unit_name || "");
                                setLogTopicTaught(lec.topic_discussed || lec.topic_planned || "");
                              }
                            }}
                            className="px-2 py-1 rounded border border-ink/15 text-[10px] font-mono font-semibold text-ink hover:bg-paper-muted transition-colors shrink-0"
                          >
                            {isEditing ? "Cancel" : log ? "Edit Log" : "+ Log Topic"}
                          </button>
                        )}
                      </div>

                      {/* Conducted topic display */}
                      {(isConcluded || log || lec.topic_discussed) && (
                        <div className="p-2 rounded bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 text-xs">
                          <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-800 dark:text-emerald-300 mb-0.5">
                            <CheckCircle2 size={11} /> Topic Conducted & Discussed
                            {lec.unit_number && ` · ${lec.unit_number}`}
                          </div>
                          <p className="font-sans text-[11px] text-ink dark:text-ink-dark">
                            {log?.topic_taught || lec.topic_discussed || lec.topic_planned}
                          </p>
                        </div>
                      )}

                      {/* Planned upcoming topic display */}
                      {!isConcluded && !log && !lec.topic_discussed && lec.topic_planned && (
                        <p className="font-sans text-[11px] italic text-ink-muted dark:text-ink-muted-dark">
                          Scheduled: {lec.topic_planned}
                        </p>
                      )}

                      {/* Teacher Inline Log Form */}
                      {isEditing && (
                        <div className="mt-2 pt-2 border-t border-ink/10 dark:border-ink-dark/10 space-y-2 animate-fade-in text-xs">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="font-mono text-[10px] uppercase text-ink-muted block mb-0.5">
                                Unit Number
                              </label>
                              <input
                                type="text"
                                value={logUnitNumber}
                                onChange={(e) => setLogUnitNumber(e.target.value)}
                                placeholder="e.g. Unit 3"
                                className="w-full h-8 px-2 rounded border border-ink/20 bg-paper dark:bg-paper-dark font-mono text-xs"
                              />
                            </div>
                            <div>
                              <label className="font-mono text-[10px] uppercase text-ink-muted block mb-0.5">
                                Unit Title
                              </label>
                              <input
                                type="text"
                                value={logUnitName}
                                onChange={(e) => setLogUnitName(e.target.value)}
                                placeholder="e.g. Normalization Theory"
                                className="w-full h-8 px-2 rounded border border-ink/20 bg-paper dark:bg-paper-dark font-mono text-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="font-mono text-[10px] uppercase text-ink-muted block mb-0.5">
                              Topic Taught / Discussion Summary
                            </label>
                            <textarea
                              value={logTopicTaught}
                              onChange={(e) => setLogTopicTaught(e.target.value)}
                              placeholder="What specific topic was covered in class today?"
                              rows={2}
                              className="w-full p-2 rounded border border-ink/20 bg-paper dark:bg-paper-dark font-mono text-xs outline-none"
                            />
                          </div>

                          <button
                            onClick={() => handleSaveTopicLog(selectedDate, lec.id)}
                            className="px-3 py-1.5 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-vermilion-hover shadow-sm"
                          >
                            Save Lesson Record
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* VIEW MODE 2: BY SUBJECT SYLLABUS & LESSON PROGRESSION */}
      {/* ==================================================================== */}
      {viewMode === "subject" && (
        <div className="space-y-5 animate-fade-in">
          {/* Subject Selector Bar */}
          <div className="space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block font-bold">
              Select Curriculum Subject
            </span>

            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {availableSubjects.map((sub) => {
                const isSelected = sub.code === selectedSubjectCode;
                return (
                  <button
                    key={sub.code}
                    onClick={() => {
                      setSelectedSubjectCode(sub.code);
                      reloadSubjectData(sub.code);
                    }}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                      isSelected
                        ? "bg-ink text-paper dark:bg-ink-dark dark:text-paper-dark border-transparent shadow-sm"
                        : "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark border-ink/15 hover:border-ink/30"
                    }`}
                  >
                    {sub.monogram} · {sub.code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subject Overview & Progress Banner */}
          {subjectReport && (
            <div className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark space-y-4 shadow-subtle">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded border border-ink/15 bg-vermilion-light/50 dark:bg-vermilion/20 text-vermilion flex items-center justify-center font-mono text-sm font-bold shrink-0">
                    {subjectReport.monogram}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase text-ink-muted dark:text-ink-muted-dark block">
                      {subjectReport.subjectCode} · {subjectReport.section}
                    </span>
                    <h2 className="font-serif text-lg font-bold text-ink dark:text-ink-dark leading-snug">
                      {subjectReport.subjectName}
                    </h2>
                    <p className="font-mono text-xs text-ink-muted dark:text-ink-muted-dark mt-0.5">
                      Faculty: {subjectReport.facultyName} · Room: {subjectReport.roomCode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Progress Metrics */}
              <div className="space-y-1.5 pt-2 border-t border-ink/10 dark:border-ink-dark/10">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-ink-muted dark:text-ink-muted-dark">
                    Syllabus Coverage: <strong className="text-ink dark:text-ink-dark">{subjectReport.conductedCount}</strong> of {subjectReport.totalLectures} Lectures Conducted
                  </span>
                  <span className="font-bold text-vermilion">
                    {subjectReport.completionPercent}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-paper-muted dark:bg-paper-muted-dark overflow-hidden">
                  <div
                    className="h-full bg-vermilion transition-all duration-500 rounded-full"
                    style={{ width: `${subjectReport.completionPercent}%` }}
                  />
                </div>
              </div>

              {/* Filter Tabs: All / Conducted / Upcoming */}
              <div className="flex items-center gap-2 pt-1 font-mono text-xs">
                <button
                  onClick={() => setSubjectFilter("all")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    subjectFilter === "all"
                      ? "bg-ink/10 dark:bg-ink-dark/20 text-ink dark:text-ink-dark font-bold"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  All Lectures ({subjectReport.totalLectures})
                </button>
                <button
                  onClick={() => setSubjectFilter("conducted")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    subjectFilter === "conducted"
                      ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  Conducted ({subjectReport.conductedCount})
                </button>
                <button
                  onClick={() => setSubjectFilter("upcoming")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    subjectFilter === "upcoming"
                      ? "bg-paper-muted dark:bg-paper-muted-dark text-ink dark:text-ink-dark font-bold border border-ink/10"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  Upcoming ({subjectReport.upcomingCount})
                </button>
              </div>
            </div>
          )}

          {/* Chronological List of Lectures */}
          <div className="space-y-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block font-bold">
              Semester Lecture Timeline (Chronological Order)
            </span>

            {filteredSubjectLectures.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-ink/15 rounded-md text-xs text-ink-muted">
                No lectures match the selected filter.
              </div>
            ) : (
              filteredSubjectLectures.map((lec) => {
                const isEditing = editingLectureId === lec.id;

                return (
                  <div
                    key={lec.id}
                    className={`p-3 rounded border transition-all ${
                      lec.isLive
                        ? "border-vermilion ring-1 ring-vermilion/30 bg-vermilion-light/20 dark:bg-vermilion/10"
                        : lec.isConducted
                        ? "border-ink/15 dark:border-ink-dark/15 bg-paper dark:bg-paper-dark"
                        : "border-ink/10 dark:border-ink-dark/10 bg-paper-card/60 dark:bg-paper-card-dark/60 opacity-90"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-ink dark:text-ink-dark">
                            Lecture {String(lec.lectureNumber).padStart(2, "0")}
                          </span>

                          {/* Status Badge */}
                          {lec.isLive ? (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-vermilion text-white animate-pulse">
                              Live Now
                            </span>
                          ) : lec.isConducted ? (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                              <CheckCircle2 size={10} /> Conducted
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono text-ink-muted bg-paper-muted border border-ink/10">
                              <Clock size={10} /> Upcoming
                            </span>
                          )}
                        </div>

                        <div className="font-mono text-[11px] text-ink-muted dark:text-ink-muted-dark mt-0.5">
                          <span>{lec.dayName.slice(0, 3)}, {new Date(lec.date + "T12:00:00").toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
                          <span className="mx-1.5">·</span>
                          <span className="tabular-nums">{formatTimeDisplay(lec.startTime)} – {formatTimeDisplay(lec.endTime)}</span>
                          <span className="mx-1.5">·</span>
                          <span>{lec.roomCode}</span>
                        </div>
                      </div>

                      {/* Teacher inline edit log button */}
                      {isStaff && (
                        <button
                          onClick={() => {
                            if (isEditing) {
                              setEditingLectureId(null);
                              setEditingLectureDate(null);
                            } else {
                              setEditingLectureId(lec.id);
                              setEditingLectureDate(lec.date);
                              setLogUnitNumber(lec.unitNumber || "Unit 1");
                              setLogUnitName(lec.unitName || "");
                              setLogTopicTaught(lec.topicDiscussed || lec.topic || "");
                            }
                          }}
                          className="px-2 py-1 rounded border border-ink/15 text-[10px] font-mono font-semibold text-ink hover:bg-paper-muted transition-colors shrink-0"
                        >
                          {isEditing ? "Cancel" : lec.hasCustomLog ? "Edit Record" : "+ Log Record"}
                        </button>
                      )}
                    </div>

                    {/* Unit & Topic Details */}
                    <div className="mt-2 pt-2 border-t border-ink/10 dark:border-ink-dark/10 space-y-1">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark">
                        {lec.unitNumber} · {lec.unitName}
                      </div>

                      {lec.isConducted ? (
                        <div className="p-2 rounded bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 text-xs">
                          <span className="font-mono text-[10px] font-bold text-emerald-800 dark:text-emerald-300 block mb-0.5">
                            Conducted Content:
                          </span>
                          <p className="font-sans text-[11px] text-ink dark:text-ink-dark">
                            {lec.topicDiscussed || lec.topic}
                          </p>
                        </div>
                      ) : (
                        <div className="p-2 rounded bg-paper-muted/50 dark:bg-paper-muted-dark/50 border border-ink/10 text-xs">
                          <span className="font-mono text-[10px] font-medium text-ink-muted dark:text-ink-muted-dark block mb-0.5">
                            Scheduled Curriculum Topic:
                          </span>
                          <p className="font-sans text-[11px] text-ink dark:text-ink-dark">
                            {lec.topic}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Inline Teacher Lesson Record Form */}
                    {isEditing && (
                      <div className="mt-2 pt-2 border-t border-ink/10 dark:border-ink-dark/10 space-y-2 animate-fade-in text-xs">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="font-mono text-[10px] uppercase text-ink-muted block mb-0.5">
                              Unit Number
                            </label>
                            <input
                              type="text"
                              value={logUnitNumber}
                              onChange={(e) => setLogUnitNumber(e.target.value)}
                              placeholder="e.g. Unit 3"
                              className="w-full h-8 px-2 rounded border border-ink/20 bg-paper dark:bg-paper-dark font-mono text-xs"
                            />
                          </div>
                          <div>
                            <label className="font-mono text-[10px] uppercase text-ink-muted block mb-0.5">
                              Unit Title
                            </label>
                            <input
                              type="text"
                              value={logUnitName}
                              onChange={(e) => setLogUnitName(e.target.value)}
                              placeholder="e.g. Normalization Theory"
                              className="w-full h-8 px-2 rounded border border-ink/20 bg-paper dark:bg-paper-dark font-mono text-xs"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="font-mono text-[10px] uppercase text-ink-muted block mb-0.5">
                            Topic Conducted & Covered
                          </label>
                          <textarea
                            value={logTopicTaught}
                            onChange={(e) => setLogTopicTaught(e.target.value)}
                            placeholder="What specific topic was covered in this lecture?"
                            rows={2}
                            className="w-full p-2 rounded border border-ink/20 bg-paper dark:bg-paper-dark font-mono text-xs outline-none"
                          />
                        </div>

                        <button
                          onClick={() => handleSaveTopicLog(lec.date, lec.id)}
                          className="px-3 py-1.5 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-vermilion-hover shadow-sm"
                        >
                          Save Lecture Record
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
