// ============================================================================
// EDUCAST FACULTY-EXCLUSIVE BROADCAST STATION
// Reserved Exclusively for Faculty Members & Course Mentors
// 1. Send Lecture Notification: On-Demand WhatsApp/SMS Alert (Teacher + Time + Room)
// 2. Start Lecture: Publish Unit Name, Unit # and Topic to be Discussed
// 3. End Lecture: Publish Summary of What Was Discussed & Homework
// 4. Timetable Change: Room Change, Reschedule, or Cancellation with 10s Undo Window
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import { mockDb } from "@/lib/db/mockDb";
import { LectureInstance, ChangeType, Room } from "@/lib/db/types";
import { formatTimeDisplay } from "@/lib/timetable/calculator";
import {
  ArrowLeft,
  Send,
  PlayCircle,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Bell,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function BroadcastPage() {
  const [mounted, setMounted] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState(() => mockDb.getCurrentUser());
  const [lectures, setLectures] = useState<LectureInstance[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);

  // Action Tabs: "notify" | "start" | "end" | "change"
  const [broadcastMode, setBroadcastMode] = useState<"notify" | "start" | "end" | "change">("notify");

  // Form State
  const [selectedLectureId, setSelectedLectureId] = useState<string>("");
  const [changeType, setChangeType] = useState<ChangeType>("room_changed");
  const [newRoomId, setNewRoomId] = useState<string>("");
  const [newStartTime, setNewStartTime] = useState<string>("");
  const [note, setNote] = useState<string>("");

  // Specific On-Demand Notification State
  const [notifyTeacherName, setNotifyTeacherName] = useState<string>("");
  const [notifyCustomNote, setNotifyCustomNote] = useState<string>("");
  const [sendExternalAlert, setSendExternalAlert] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);

  // Pedagogical State (Unit & Topic tracking)
  const [unitNumber, setUnitNumber] = useState<string>("Unit 3");
  const [unitName, setUnitName] = useState<string>("Relational Database Design & Normalization");
  const [topicPlanned, setTopicPlanned] = useState<string>(
    "Lossless Join Decomposition, BCNF & Multivalued Dependencies"
  );
  const [topicDiscussed, setTopicDiscussed] = useState<string>(
    "Covered 3NF vs BCNF proofs. Completed exercise 3.2. Next class: 4th Normal Form."
  );

  // Undo Window State
  const [broadcastedEventId, setBroadcastedEventId] = useState<string | null>(null);
  const [undoToken, setUndoToken] = useState<string | null>(null);
  const [undoSecondsLeft, setUndoSecondsLeft] = useState<number>(0);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  // Live Twilio Recipient Settings
  const [notifyPhone, setNotifyPhone] = useState<string>("");
  const [notifyChannel, setNotifyChannel] = useState<"whatsapp" | "sms">("whatsapp");

  const getAvailableLectures = () => {
    const today = mockDb.getTodayLectures();
    if (today.length > 0) return today;
    const weekMap = mockDb.getWeekLectures();
    return Object.values(weekMap).flat().slice(0, 8);
  };

  useEffect(() => {
    setMounted(true);
    const user = mockDb.getCurrentUser();
    setCurrentUser(user);
    if (typeof window !== "undefined") {
      const savedPhone = localStorage.getItem("educast_broadcast_phone");
      if (savedPhone) setNotifyPhone(savedPhone);
    }

    const list = getAvailableLectures();
    setLectures(list);

    let initialLecture = list[0];
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const queryLectureId = params.get("lectureId");
      const queryMode = params.get("mode");
      if (queryMode === "notify" || queryMode === "start" || queryMode === "end" || queryMode === "change") {
        setBroadcastMode(queryMode);
      }
      if (queryLectureId) {
        const matched = list.find((l) => l.id === queryLectureId);
        if (matched) initialLecture = matched;
      }
    }

    if (initialLecture) {
      setSelectedLectureId(initialLecture.id);
      setNotifyTeacherName(initialLecture.faculty?.name || user.name);
      if (initialLecture.unit_number) setUnitNumber(initialLecture.unit_number);
      if (initialLecture.unit_name) setUnitName(initialLecture.unit_name);
      if (initialLecture.topic_planned) setTopicPlanned(initialLecture.topic_planned);
    }

    const entities = mockDb.getEntities();
    setRooms(entities.rooms);
    if (entities.rooms.length > 0) setNewRoomId(entities.rooms[0].code);
  }, []);

  const handleSelectLecture = (id: string) => {
    setSelectedLectureId(id);
    const lec = lectures.find((l) => l.id === id);
    if (lec) {
      setNotifyTeacherName(lec.faculty?.name || currentUser.name);
      if (lec.unit_number) setUnitNumber(lec.unit_number);
      if (lec.unit_name) setUnitName(lec.unit_name);
      if (lec.topic_planned) setTopicPlanned(lec.topic_planned);
    }
  };

  const handlePhoneChange = (val: string) => {
    setNotifyPhone(val);
    if (typeof window !== "undefined") {
      localStorage.setItem("educast_broadcast_phone", val);
    }
  };

  const dispatchLiveAlert = async (
    payload: Record<string, unknown>,
    forceDispatch: boolean = false
  ): Promise<{ ok: boolean; msg: string }> => {
    if (!forceDispatch && !sendExternalAlert) {
      return { ok: true, msg: "" };
    }
    if (!notifyPhone.trim()) {
      return {
        ok: false,
        msg: "Please enter a recipient WhatsApp/SMS phone number (e.g. +91...)",
      };
    }

    try {
      const res = await fetch("/api/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          actorRole: currentUser.role,
          facultyName: currentUser.name,
          notifyPhone: notifyPhone.trim(),
          notifyChannel,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, msg: data.error || "Dispatch failed." };
      }
      if (data.dispatched) {
        if (data.success) {
          return {
            ok: true,
            msg: data.isMock
              ? `Simulated ${data.channel} sent (ID: ${data.messageId}).`
              : `Sent via Twilio ${data.channel.toUpperCase()} (ID: ${data.messageId}, Status: ${data.status}).`,
          };
        }
        return { ok: false, msg: `Twilio error: ${data.error}` };
      }
      return { ok: true, msg: data.message || "" };
    } catch (err: unknown) {
      return { ok: false, msg: err instanceof Error ? err.message : String(err) };
    }
  };

  // Undo countdown timer
  useEffect(() => {
    if (undoSecondsLeft <= 0) return;
    const interval = setInterval(() => {
      setUndoSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval);
          setUndoToken(null);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [undoSecondsLeft]);

  const selectedLecture = lectures.find((l) => l.id === selectedLectureId);
  const isFaculty = currentUser.role === "faculty" || currentUser.role === "admin";

  // Dedicated On-Demand Lecture Notification Handler (Only triggers when Teacher explicitly clicks Send!)
  const handleSendLectureNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLecture) return;
    setErrorNotice(null);
    setActionNotice(null);
    setIsSending(true);

    try {
      const result = await dispatchLiveAlert(
        {
          changeType: "lecture_notification",
          section: selectedLecture.section || currentUser.section || "CSE-15",
          subjectName: selectedLecture.subject?.name,
          subjectCode: selectedLecture.subject?.code,
          teacherName: notifyTeacherName || selectedLecture.faculty?.name || currentUser.name,
          startTime: formatTimeDisplay(selectedLecture.start_time),
          endTime: formatTimeDisplay(selectedLecture.end_time),
          roomCode: selectedLecture.room?.code,
          unitNumber: selectedLecture.unit_number,
          unitName: selectedLecture.unit_name,
          note: notifyCustomNote,
        },
        true
      );

      if (result.ok) {
        setActionNotice(
          `Notification sent for ${selectedLecture.subject?.name} (${formatTimeDisplay(selectedLecture.start_time)}–${formatTimeDisplay(selectedLecture.end_time)}). ${result.msg}`
        );
      } else {
        setErrorNotice(result.msg);
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleStartLecture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLecture) return;
    setErrorNotice(null);
    setActionNotice(null);
    try {
      mockDb.startLecture(selectedLecture.id, unitNumber, unitName, topicPlanned);
      const delivery = await dispatchLiveAlert({
        changeType: "started",
        section: selectedLecture.section,
        subjectName: selectedLecture.subject?.name,
        subjectCode: selectedLecture.subject?.code,
        teacherName: selectedLecture.faculty?.name || currentUser.name,
        startTime: formatTimeDisplay(selectedLecture.start_time),
        endTime: formatTimeDisplay(selectedLecture.end_time),
        roomCode: selectedLecture.room?.code,
        unitNumber,
        unitName,
        topicPlanned,
      });
      if (!delivery.ok && delivery.msg) {
        setErrorNotice(delivery.msg);
      }
      setActionNotice(
        `Class started for ${selectedLecture.subject?.name}! ${delivery.msg ? delivery.msg : "Updated on timetable."}`
      );
      setLectures(getAvailableLectures());
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  const handleEndLecture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLecture) return;
    setErrorNotice(null);
    setActionNotice(null);
    try {
      mockDb.endLecture(selectedLecture.id, topicDiscussed);
      const delivery = await dispatchLiveAlert({
        changeType: "ended",
        section: selectedLecture.section,
        subjectName: selectedLecture.subject?.name,
        subjectCode: selectedLecture.subject?.code,
        teacherName: selectedLecture.faculty?.name || currentUser.name,
        startTime: formatTimeDisplay(selectedLecture.start_time),
        endTime: formatTimeDisplay(selectedLecture.end_time),
        roomCode: selectedLecture.room?.code,
        topicDiscussed,
      });
      if (!delivery.ok && delivery.msg) {
        setErrorNotice(delivery.msg);
      }
      setActionNotice(
        `Class concluded for ${selectedLecture.subject?.name}! ${delivery.msg ? delivery.msg : "Summary logged."}`
      );
      setLectures(getAvailableLectures());
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  const handleSendChangeBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLecture) return;
    setErrorNotice(null);
    setActionNotice(null);

    try {
      const oldRoom = selectedLecture.room?.code;
      const res = mockDb.broadcastChange(selectedLecture.id, changeType, {
        new_room_id: newRoomId,
        new_start_time: newStartTime || selectedLecture.start_time,
        note,
      });

      setBroadcastedEventId(res.changeEvent.id);
      setUndoToken(res.undoToken);
      setUndoSecondsLeft(10);

      const delivery = await dispatchLiveAlert({
        changeType,
        section: selectedLecture.section,
        subjectName: selectedLecture.subject?.name,
        subjectCode: selectedLecture.subject?.code,
        teacherName: selectedLecture.faculty?.name || currentUser.name,
        oldRoomCode: oldRoom,
        roomCode: selectedLecture.room?.code,
        newRoomId,
        startTime: formatTimeDisplay(selectedLecture.start_time),
        endTime: formatTimeDisplay(selectedLecture.end_time),
        newStartTime: newStartTime || selectedLecture.start_time,
        note,
      });
      if (!delivery.ok && delivery.msg) {
        setErrorNotice(delivery.msg);
      }
      if (delivery.ok && delivery.msg) {
        setActionNotice(delivery.msg);
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  const handleUndo = () => {
    if (!undoToken || !selectedLecture || !broadcastedEventId) return;
    const ok = mockDb.undoBroadcast(undoToken, selectedLecture.id, broadcastedEventId);
    if (ok) {
      setUndoToken(null);
      setUndoSecondsLeft(0);
      setActionNotice("Broadcast cancelled. Original timetable schedule restored.");
      setLectures(getAvailableLectures());
    }
  };

  if (!mounted) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-16 text-center font-mono text-xs text-ink-muted">
        Loading Broadcast Station...
      </div>
    );
  }

  if (!isFaculty) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 rounded-full border border-ink/20 dark:border-ink-dark/20 bg-paper-muted dark:bg-paper-muted-dark mx-auto flex items-center justify-center text-ink-muted">
          <Lock size={22} />
        </div>

        <div>
          <h1 className="font-serif text-2xl font-semibold text-ink dark:text-ink-dark">
            Faculty-Exclusive Broadcast Station
          </h1>
          <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark max-w-md mx-auto mt-1 leading-relaxed">
            Sending lecture notifications, starting lectures with unit/topic agendas, concluding sessions, and room changes are reserved exclusively for verified faculty members.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-vermilion-hover shadow-sm"
          >
            Sign In with Faculty ID <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted dark:text-ink-muted-dark hover:text-ink"
        >
          <ArrowLeft size={14} /> Back to Today
        </Link>

        <span className="font-mono text-xs px-2.5 py-1 rounded border border-vermilion/30 bg-vermilion-light text-vermilion font-bold">
          {currentUser.name}
        </span>
      </div>

      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-dark tracking-tight">
          Faculty Broadcast Station
        </h1>
        <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
          Send on-demand WhatsApp/SMS notifications for specific lectures only when needed.
        </p>
      </div>

      {/* Undo Toast */}
      {undoSecondsLeft > 0 && (
        <div className="p-4 rounded-md border-2 border-vermilion bg-paper-card dark:bg-paper-card-dark shadow-md animate-stamp-in flex items-center justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-vermilion font-bold block">
              Schedule Updated
            </span>
            <p className="font-sans text-xs text-ink dark:text-ink-dark mt-0.5">
              Timetable updated.{" "}
              <span className="font-mono font-bold text-vermilion">{undoSecondsLeft}s</span> left to undo.
            </p>
          </div>
          <button
            onClick={handleUndo}
            className="px-3 py-1.5 rounded border border-vermilion bg-vermilion text-white font-mono text-xs font-bold hover:bg-vermilion-hover"
          >
            Undo
          </button>
        </div>
      )}

      {errorNotice && (
        <div className="p-3 rounded border border-red-300 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300 font-sans text-xs animate-fade-in">
          {errorNotice}
        </div>
      )}

      {actionNotice && (
        <div className="p-3 rounded border border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300 font-sans text-xs animate-fade-in flex items-center gap-2">
          <CheckCircle2 size={16} className="shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Mode Switcher Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded bg-paper-muted/60 dark:bg-paper-muted-dark/60 border border-ink/10 dark:border-ink-dark/10">
        <button
          type="button"
          onClick={() => setBroadcastMode("notify")}
          className={`py-2 px-2 rounded font-mono text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
            broadcastMode === "notify"
              ? "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark shadow-sm border border-ink/10"
              : "text-ink-muted dark:text-ink-muted-dark hover:text-ink"
          }`}
        >
          <Bell size={13} className="text-vermilion" /> Send Alert
        </button>

        <button
          type="button"
          onClick={() => setBroadcastMode("start")}
          className={`py-2 px-2 rounded font-mono text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
            broadcastMode === "start"
              ? "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark shadow-sm border border-ink/10"
              : "text-ink-muted dark:text-ink-muted-dark hover:text-ink"
          }`}
        >
          <PlayCircle size={13} className="text-emerald-600" /> Start Class
        </button>

        <button
          type="button"
          onClick={() => setBroadcastMode("end")}
          className={`py-2 px-2 rounded font-mono text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
            broadcastMode === "end"
              ? "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark shadow-sm border border-ink/10"
              : "text-ink-muted dark:text-ink-muted-dark hover:text-ink"
          }`}
        >
          <CheckCircle2 size={13} className="text-blue-600" /> End Class
        </button>

        <button
          type="button"
          onClick={() => setBroadcastMode("change")}
          className={`py-2 px-2 rounded font-mono text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
            broadcastMode === "change"
              ? "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark shadow-sm border border-ink/10"
              : "text-ink-muted dark:text-ink-muted-dark hover:text-ink"
          }`}
        >
          <AlertTriangle size={13} className="text-amber-600" /> Change
        </button>
      </div>

      {/* Shared Recipient Input (Needed for WhatsApp/SMS delivery) */}
      <div className="p-3 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-ink-muted dark:text-ink-muted-dark">
            Recipient WhatsApp / SMS Phone(s)
          </span>
          <span className="font-mono text-[10px] text-vermilion">
            Sent only on explicit action
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={notifyPhone}
            onChange={(e) => handlePhoneChange(e.target.value)}
            placeholder="e.g. +9198XXXXXXXX (comma-separated for multiple)"
            className="flex-1 h-9 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-mono text-xs text-ink dark:text-ink-dark outline-none focus:border-vermilion"
          />
          <div className="flex items-center gap-1 bg-paper-muted dark:bg-paper-muted-dark p-1 rounded border border-ink/10 shrink-0">
            <button
              type="button"
              onClick={() => setNotifyChannel("whatsapp")}
              className={`px-2.5 py-1 rounded font-mono text-[11px] font-semibold transition-all ${
                notifyChannel === "whatsapp"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => setNotifyChannel("sms")}
              className={`px-2.5 py-1 rounded font-mono text-[11px] font-semibold transition-all ${
                notifyChannel === "sms"
                  ? "bg-ink text-paper dark:bg-ink-dark dark:text-paper-dark shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              SMS
            </button>
          </div>
        </div>
        <p className="font-mono text-[10px] text-ink-muted dark:text-ink-muted-dark">
          10-digit Indian numbers automatically format with +91 (e.g. 9876543210 → +919876543210).
        </p>
      </div>

      {/* MODE 0: DEDICATED ON-DEMAND LECTURE NOTIFICATION */}
      {broadcastMode === "notify" && (
        <form onSubmit={handleSendLectureNotification} className="space-y-4 p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark shadow-subtle animate-fade-in">
          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              Select Specific Lecture to Notify
            </label>
            <select
              value={selectedLectureId}
              onChange={(e) => handleSelectLecture(e.target.value)}
              className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-serif text-base text-ink dark:text-ink-dark outline-none focus:border-ink"
            >
              {lectures.map((l) => (
                <option key={l.id} value={l.id}>
                  {formatTimeDisplay(l.start_time)}–{formatTimeDisplay(l.end_time)} · {l.subject?.name} ({l.room?.code})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                Teacher Name
              </label>
              <input
                type="text"
                value={notifyTeacherName}
                onChange={(e) => setNotifyTeacherName(e.target.value)}
                placeholder="Teacher name"
                className="w-full h-10 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-xs text-ink dark:text-ink-dark outline-none"
                required
              />
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                Time & Room
              </label>
              <div className="h-10 px-3 rounded border border-ink/15 dark:border-ink-dark/15 bg-paper-muted/50 dark:bg-paper-muted-dark/50 font-mono text-xs text-ink dark:text-ink-dark flex items-center tabular-nums">
                {selectedLecture
                  ? `${formatTimeDisplay(selectedLecture.start_time)}–${formatTimeDisplay(selectedLecture.end_time)} · ${selectedLecture.room?.code}`
                  : "—"}
              </div>
            </div>
          </div>

          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              Optional Note / Message for Students
            </label>
            <textarea
              rows={2}
              value={notifyCustomNote}
              onChange={(e) => setNotifyCustomNote(e.target.value)}
              placeholder="e.g. Bring lab manual, attendance starts sharply on time."
              className="w-full p-2.5 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-xs text-ink dark:text-ink-dark outline-none leading-relaxed"
            />
          </div>

          {/* WhatsApp Preview */}
          <div className="p-3 rounded border border-emerald-300 dark:border-emerald-800 bg-[#EFEAE2] dark:bg-[#111B21] text-xs space-y-1">
            <span className="font-mono text-[10px] uppercase font-bold text-emerald-800 dark:text-emerald-400 block">
              WhatsApp Notification Preview (Sent Only When You Click Below)
            </span>
            <div className="font-sans leading-relaxed text-ink dark:text-[#E9EDEF] whitespace-pre-line">
              <strong>Educast Lecture Notification</strong> ({selectedLecture?.section || currentUser.section || "CSE-15"})
              {"\n"}Subject: {selectedLecture?.subject?.name || "Lecture"} {selectedLecture?.subject?.code ? `(${selectedLecture.subject.code})` : ""}
              {"\n"}Teacher: {notifyTeacherName || currentUser.name}
              {"\n"}Time: {selectedLecture ? `${formatTimeDisplay(selectedLecture.start_time)} – ${formatTimeDisplay(selectedLecture.end_time)}` : "Today"}
              {"\n"}Room: {selectedLecture?.room?.code || "KC-402"}
              {notifyCustomNote ? `\nNote: ${notifyCustomNote}` : ""}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSending}
            className="w-full h-11 rounded bg-vermilion hover:bg-vermilion-hover text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50"
          >
            <Send size={15} /> {isSending ? "Sending WhatsApp Alert..." : "Send Lecture Notification"}
          </button>
        </form>
      )}

      {/* MODE 1: START LECTURE (Unit Name, Unit # & Planned Topic) */}
      {broadcastMode === "start" && (
        <form onSubmit={handleStartLecture} className="space-y-4 p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark shadow-subtle animate-fade-in">
          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              Select Lecture to Start
            </label>
            <select
              value={selectedLectureId}
              onChange={(e) => handleSelectLecture(e.target.value)}
              className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-serif text-base text-ink dark:text-ink-dark outline-none focus:border-ink"
            >
              {lectures.map((l) => (
                <option key={l.id} value={l.id}>
                  {formatTimeDisplay(l.start_time)}–{formatTimeDisplay(l.end_time)} · {l.subject?.name} ({l.room?.code})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                Unit Number
              </label>
              <input
                type="text"
                value={unitNumber}
                onChange={(e) => setUnitNumber(e.target.value)}
                placeholder="e.g. Unit 3"
                className="w-full h-10 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-mono text-xs text-ink dark:text-ink-dark outline-none"
                required
              />
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                Unit Name
              </label>
              <input
                type="text"
                value={unitName}
                onChange={(e) => setUnitName(e.target.value)}
                placeholder="e.g. Normalization & Decomposition"
                className="w-full h-10 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-xs text-ink dark:text-ink-dark outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              What topic will be discussed in class?
            </label>
            <textarea
              rows={3}
              value={topicPlanned}
              onChange={(e) => setTopicPlanned(e.target.value)}
              placeholder="e.g. Lossless Join Decomposition, BCNF & Multivalued Dependencies"
              className="w-full p-2.5 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-xs text-ink dark:text-ink-dark outline-none leading-relaxed"
              required
            />
          </div>

          <label className="flex items-center gap-2 font-mono text-xs text-ink dark:text-ink-dark cursor-pointer">
            <input
              type="checkbox"
              checked={sendExternalAlert}
              onChange={(e) => setSendExternalAlert(e.target.checked)}
              className="w-4 h-4 accent-vermilion"
            />
            <span>Also send WhatsApp / SMS alert to recipient phone above</span>
          </label>

          <button
            type="submit"
            className="w-full h-11 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <PlayCircle size={15} /> Ring Bell & Start Class
          </button>
        </form>
      )}

      {/* MODE 2: END LECTURE (Summary of What Was Discussed) */}
      {broadcastMode === "end" && (
        <form onSubmit={handleEndLecture} className="space-y-4 p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark shadow-subtle animate-fade-in">
          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              Select Lecture to Conclude
            </label>
            <select
              value={selectedLectureId}
              onChange={(e) => handleSelectLecture(e.target.value)}
              className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-serif text-base text-ink dark:text-ink-dark outline-none focus:border-ink"
            >
              {lectures.map((l) => (
                <option key={l.id} value={l.id}>
                  {formatTimeDisplay(l.start_time)}–{formatTimeDisplay(l.end_time)} · {l.subject?.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              What was discussed in class? (Key Takeaways & Homework)
            </label>
            <textarea
              rows={4}
              value={topicDiscussed}
              onChange={(e) => setTopicDiscussed(e.target.value)}
              placeholder="e.g. Covered 3NF vs BCNF proofs. Completed exercise 3.2. Next class: 4th Normal Form."
              className="w-full p-2.5 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-xs text-ink dark:text-ink-dark outline-none leading-relaxed"
              required
            />
          </div>

          <label className="flex items-center gap-2 font-mono text-xs text-ink dark:text-ink-dark cursor-pointer">
            <input
              type="checkbox"
              checked={sendExternalAlert}
              onChange={(e) => setSendExternalAlert(e.target.checked)}
              className="w-4 h-4 accent-vermilion"
            />
            <span>Also send WhatsApp / SMS summary to recipient phone above</span>
          </label>

          <button
            type="submit"
            className="w-full h-11 rounded bg-blue-700 hover:bg-blue-800 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <CheckCircle2 size={15} /> Conclude Session & Publish Notes
          </button>
        </form>
      )}

      {/* MODE 3: TIMETABLE CHANGE (Room Change / Cancel / Reschedule) */}
      {broadcastMode === "change" && (
        <form onSubmit={handleSendChangeBroadcast} className="space-y-4 p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark shadow-subtle animate-fade-in">
          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              Select Lecture
            </label>
            <select
              value={selectedLectureId}
              onChange={(e) => handleSelectLecture(e.target.value)}
              className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-serif text-base text-ink dark:text-ink-dark outline-none focus:border-ink"
            >
              {lectures.map((l) => (
                <option key={l.id} value={l.id}>
                  {formatTimeDisplay(l.start_time)} · {l.subject?.name} (Current: {l.room?.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              Change Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { type: "room_changed", label: "Room Change" },
                  { type: "cancelled", label: "Cancelled" },
                  { type: "moved", label: "Rescheduled" },
                ] as const
              ).map((t) => (
                <button
                  type="button"
                  key={t.type}
                  onClick={() => setChangeType(t.type)}
                  className={`h-10 rounded border font-mono text-xs font-medium transition-all ${
                    changeType === t.type
                      ? "border-vermilion bg-vermilion-light text-vermilion font-bold"
                      : "border-ink/15 dark:border-ink-dark/15 text-ink dark:text-ink-dark hover:border-ink/30"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {changeType === "room_changed" && (
            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                New Room Code (Select from KC, AB, BH, RJ Blocks)
              </label>
              <select
                value={newRoomId}
                onChange={(e) => setNewRoomId(e.target.value)}
                className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-mono text-xs text-ink dark:text-ink-dark outline-none"
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.code}>
                    {r.code} ({r.building_id.toUpperCase()}, Floor {r.floor}, Cap: {r.capacity})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
              One-Line Reason for Batch
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Projector down in KC-402, shifted to KC Lab 9"
              className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-xs text-ink dark:text-ink-dark outline-none"
              required
            />
          </div>

          <label className="flex items-center gap-2 font-mono text-xs text-ink dark:text-ink-dark cursor-pointer">
            <input
              type="checkbox"
              checked={sendExternalAlert}
              onChange={(e) => setSendExternalAlert(e.target.checked)}
              className="w-4 h-4 accent-vermilion"
            />
            <span>Also send WhatsApp / SMS alert to recipient phone above</span>
          </label>

          <button
            type="submit"
            className="w-full h-11 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-vermilion-hover flex items-center justify-center gap-2 shadow-sm"
          >
            <Send size={15} /> Broadcast Change (10s Undo)
          </button>
        </form>
      )}
    </div>
  );
}
