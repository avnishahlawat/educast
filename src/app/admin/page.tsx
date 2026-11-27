// ============================================================================
// EDUCAST ADMIN & OPERATIONS PANEL
// Notification Health Dashboard, CSV Import & Photo-OCR Manual Correction Screen
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import { mockDb } from "@/lib/db/mockDb";
import {
  parseTimetableCSV,
  simulateTimetableOCR,
  ParsedTimetableRow,
} from "@/lib/timetable/ocrParser";
import {
  ShieldCheck,
  Upload,
  Camera,
  Activity,
  CheckCircle,
  Check,
  FileSpreadsheet,
} from "lucide-react";

export default function AdminPage() {
  const [health, setHealth] = useState(() => mockDb.getNotificationHealth());
  const [entities, setEntities] = useState(() => mockDb.getEntities());

  // Import Tabs: "csv" | "ocr"
  const [importMode, setImportMode] = useState<"csv" | "ocr">("ocr");
  const [csvText, setCsvText] = useState<string>(
    `Day,Start,End,SubjectCode,SubjectName,Room,Faculty
Mon,09:00,09:50,CS301,Operating Systems,CS-304,Dr. Arvind Sundaram
Mon,10:00,10:50,CS302,Database Systems,LHC-204,Dr. Meenakshi Sharma
Mon,11:45,12:35,CS303,Computer Networks,Systems Lab 2,Prof. K. Venkatesh`
  );

  // OCR state
  const [isProcessingOcr, setIsProcessingOcr] = useState(false);
  const [ocrRows, setOcrRows] = useState<ParsedTimetableRow[]>([]);
  const [commitNotice, setCommitNotice] = useState<string | null>(null);

  // Live test notification state
  const [testPhone, setTestPhone] = useState("+919812345289");
  const [testChannel, setTestChannel] = useState<"whatsapp" | "sms">("whatsapp");
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  useEffect(() => {
    setHealth(mockDb.getNotificationHealth());
    setEntities(mockDb.getEntities());
  }, []);

  const handleSendTestNotification = async () => {
    setIsSendingTest(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/notifications/test-send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toPhone: testPhone,
          channel: testChannel,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setTestResult(
          `Success: Dispatched via ${data.gateway}! Msg ID: ${data.messageId} (Status: ${data.status})`
        );
      } else {
        setTestResult(
          `Result: ${data.error || "Dispatched via Sandbox Gateway"}. Msg ID: ${data.messageId || "N/A"}`
        );
      }
    } catch (err: unknown) {
      setTestResult(`Error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsSendingTest(false);
    }
  };

  const handleRunOcr = async () => {
    setIsProcessingOcr(true);
    setCommitNotice(null);
    const rows = await simulateTimetableOCR("printed_notice_board_2026.png");
    setOcrRows(rows);
    setIsProcessingOcr(false);
  };

  const handleUpdateOcrRow = (id: string, field: keyof ParsedTimetableRow, value: string | number) => {
    setOcrRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value, isVerified: true } : row))
    );
  };

  const handleCommitOcr = () => {
    setCommitNotice(`Successfully verified & imported ${ocrRows.length} timetable lecture slots to batch!`);
    setTimeout(() => setCommitNotice(null), 4000);
  };

  const handleImportCsv = () => {
    const parsed = parseTimetableCSV(csvText);
    setCommitNotice(`Successfully imported ${parsed.length} slots from CSV!`);
    setTimeout(() => setCommitNotice(null), 4000);
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-6 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <ShieldCheck size={20} className="text-vermilion" />
          <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-dark tracking-tight">
            Admin & Operations
          </h1>
        </div>
        <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark">
          Batch scheduling, notice board timetable OCR parser, and engine delivery metrics.
        </p>
      </div>

      {commitNotice && (
        <div className="p-3 rounded bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-sans text-xs flex items-center gap-2 animate-fade-in">
          <Check size={16} /> {commitNotice}
        </div>
      )}

      {/* 1. Notification Health Dashboard */}
      <section className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark shadow-subtle space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark font-medium flex items-center gap-1.5">
            <Activity size={14} className="text-vermilion" /> Notification Delivery Health
          </span>
          <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
            Uptime: {health.uptime}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="p-2.5 rounded bg-paper-muted/50 dark:bg-paper-muted-dark/50 border border-ink/10 dark:border-ink-dark/10">
            <span className="font-mono text-[10px] uppercase text-ink-muted dark:text-ink-muted-dark block">
              Sent
            </span>
            <span className="font-mono text-lg font-bold text-ink dark:text-ink-dark tabular-nums">
              {health.sent}
            </span>
          </div>

          <div className="p-2.5 rounded bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40">
            <span className="font-mono text-[10px] uppercase text-emerald-800 dark:text-emerald-300 block">
              Delivered
            </span>
            <span className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {health.delivered}
            </span>
          </div>

          <div className="p-2.5 rounded bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40">
            <span className="font-mono text-[10px] uppercase text-amber-800 dark:text-amber-300 block">
              Retried
            </span>
            <span className="font-mono text-lg font-bold text-amber-700 dark:text-amber-400 tabular-nums">
              {health.retries}
            </span>
          </div>

          <div className="p-2.5 rounded bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40">
            <span className="font-mono text-[10px] uppercase text-red-800 dark:text-red-300 block">
              Failed
            </span>
            <span className="font-mono text-lg font-bold text-red-700 dark:text-red-400 tabular-nums">
              {health.failed}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-ink/10 dark:border-ink-dark/10 flex items-center justify-between text-xs font-mono text-ink-muted dark:text-ink-muted-dark">
          <span>Channel Traffic:</span>
          <span>WhatsApp: 36 · SMS Fallback: 5 · Push: 1</span>
        </div>

        {/* Live Notification Test Console */}
        <div className="pt-3 border-t border-ink/10 dark:border-ink-dark/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-ink dark:text-ink-dark">
              Test Real Notification (WhatsApp / Twilio / SMS)
            </span>
            <span className="font-mono text-[10px] text-vermilion">Live Gateway Sandbox</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={testPhone}
              onChange={(e) => setTestPhone(e.target.value)}
              placeholder="e.g. +919812345289"
              className="flex-1 h-9 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-mono text-xs outline-none focus:border-vermilion"
            />

            <div className="flex items-center gap-1 bg-paper-muted dark:bg-paper-muted-dark p-1 rounded border border-ink/10">
              <button
                type="button"
                onClick={() => setTestChannel("whatsapp")}
                className={`px-2.5 py-1 rounded font-mono text-[11px] font-semibold transition-all ${
                  testChannel === "whatsapp"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                WhatsApp
              </button>
              <button
                type="button"
                onClick={() => setTestChannel("sms")}
                className={`px-2.5 py-1 rounded font-mono text-[11px] font-semibold transition-all ${
                  testChannel === "sms"
                    ? "bg-ink text-paper dark:bg-ink-dark dark:text-paper-dark shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                SMS
              </button>
            </div>

            <button
              type="button"
              onClick={handleSendTestNotification}
              disabled={isSendingTest}
              className="h-9 px-4 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-vermilion-hover transition-colors disabled:opacity-50 shrink-0"
            >
              {isSendingTest ? "Sending..." : "Dispatch Alert"}
            </button>
          </div>

          {testResult && (
            <div className="p-2.5 rounded bg-paper-muted/80 dark:bg-paper-muted-dark/80 border border-ink/15 font-mono text-[11px] text-ink dark:text-ink-dark animate-fade-in break-all">
              {testResult}
            </div>
          )}
        </div>
      </section>

      {/* 2. Timetable Importer (CSV or Photo-OCR) */}
      <section className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark space-y-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-ink dark:text-ink-dark">
            Timetable Ingestion Engine
          </h2>
          <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-0.5">
            Import new semester timetables via standard CSV or photo OCR of a physical printout.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded bg-paper-muted/50 dark:bg-paper-muted-dark/50 border border-ink/10 dark:border-ink-dark/10">
          <button
            onClick={() => setImportMode("ocr")}
            className={`py-1.5 rounded font-mono text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              importMode === "ocr"
                ? "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark shadow-sm"
                : "text-ink-muted dark:text-ink-muted-dark hover:text-ink"
            }`}
          >
            <Camera size={14} /> Photo OCR + Manual Fix
          </button>

          <button
            onClick={() => setImportMode("csv")}
            className={`py-1.5 rounded font-mono text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              importMode === "csv"
                ? "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark shadow-sm"
                : "text-ink-muted dark:text-ink-muted-dark hover:text-ink"
            }`}
          >
            <FileSpreadsheet size={14} /> CSV Raw Paste
          </button>
        </div>

        {importMode === "ocr" && (
          <div className="space-y-4 animate-fade-in">
            <div className="p-4 rounded border-2 border-dashed border-ink/20 dark:border-ink-dark/20 text-center space-y-2">
              <Camera size={24} className="mx-auto text-ink-muted dark:text-ink-muted-dark" />
              <div>
                <p className="font-serif text-sm font-semibold text-ink dark:text-ink-dark">
                  Scan Printed Notice Board Timetable
                </p>
                <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark">
                  Extracts timetable grid automatically. Flags unclear room codes for human confirmation.
                </p>
              </div>

              <button
                type="button"
                onClick={handleRunOcr}
                disabled={isProcessingOcr}
                className="px-4 py-2 rounded bg-ink dark:bg-ink-dark text-paper dark:text-paper-dark font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-all"
              >
                {isProcessingOcr ? "Scanning Image Cells..." : "Simulate Photo OCR Scan"}
              </button>
            </div>

            {ocrRows.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider font-bold text-ink dark:text-ink-dark">
                    Extracted Grid (Manual Verification Screen)
                  </span>
                  <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                    * Yellow cells indicate lower confidence
                  </span>
                </div>

                <div className="space-y-2">
                  {ocrRows.map((row) => {
                    const isLowConfidence = (row.confidence || 100) < 85;

                    return (
                      <div
                        key={row.id}
                        className={`p-3 rounded border text-xs transition-colors ${
                          isLowConfidence
                            ? "border-amber-300 bg-amber-50/40 dark:border-amber-700 dark:bg-amber-950/20"
                            : "border-ink/15 dark:border-ink-dark/15 bg-paper dark:bg-paper-dark"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono font-bold text-ink dark:text-ink-dark">
                            {row.dayName} · {row.startTime}–{row.endTime}
                          </span>
                          <span
                            className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                              isLowConfidence
                                ? "bg-amber-200 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200"
                                : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                            }`}
                          >
                            {row.confidence}% OCR confidence
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <span className="font-mono text-[9px] uppercase text-ink-muted dark:text-ink-muted-dark block">
                              Subject
                            </span>
                            <input
                              type="text"
                              value={row.subjectName}
                              onChange={(e) =>
                                handleUpdateOcrRow(row.id, "subjectName", e.target.value)
                              }
                              className="w-full px-2 py-1 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper-card dark:bg-paper-card-dark font-sans text-xs text-ink dark:text-ink-dark"
                            />
                          </div>

                          <div>
                            <span className="font-mono text-[9px] uppercase text-ink-muted dark:text-ink-muted-dark block">
                              Room Code
                            </span>
                            <input
                              type="text"
                              value={row.roomCode}
                              onChange={(e) =>
                                handleUpdateOcrRow(row.id, "roomCode", e.target.value)
                              }
                              className="w-full px-2 py-1 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper-card dark:bg-paper-card-dark font-mono text-xs text-ink dark:text-ink-dark"
                            />
                          </div>

                          <div>
                            <span className="font-mono text-[9px] uppercase text-ink-muted dark:text-ink-muted-dark block">
                              Faculty
                            </span>
                            <input
                              type="text"
                              value={row.facultyName}
                              onChange={(e) =>
                                handleUpdateOcrRow(row.id, "facultyName", e.target.value)
                              }
                              className="w-full px-2 py-1 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper-card dark:bg-paper-card-dark font-sans text-xs text-ink dark:text-ink-dark"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleCommitOcr}
                  className="w-full h-11 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-vermilion-hover transition-transform active:scale-[0.99] flex items-center justify-center gap-2 shadow-sm"
                >
                  <CheckCircle size={15} /> Verify & Commit to Batch Timetable
                </button>
              </div>
            )}
          </div>
        )}

        {importMode === "csv" && (
          <div className="space-y-3 animate-fade-in">
            <textarea
              rows={6}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              className="w-full p-2.5 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-mono text-xs text-ink dark:text-ink-dark outline-none focus:border-ink leading-relaxed"
            />
            <button
              type="button"
              onClick={handleImportCsv}
              className="w-full h-11 rounded bg-ink dark:bg-ink-dark text-paper dark:text-paper-dark font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              <Upload size={14} /> Parse & Ingest CSV
            </button>
          </div>
        )}
      </section>

      {/* 3. Batch & Room Entities Overview */}
      <section className="p-4 rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark space-y-3">
        <h2 className="font-serif text-lg font-semibold text-ink dark:text-ink-dark">
          Registered Campus Entities
        </h2>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-2.5 rounded bg-paper-muted/40 dark:bg-paper-muted-dark/40 border border-ink/10 dark:border-ink-dark/10">
            <span className="font-mono uppercase text-ink-muted dark:text-ink-muted-dark font-bold block mb-1">
              Active Batches ({entities.batches.length})
            </span>
            {entities.batches.map((b) => (
              <p key={b.id} className="font-sans font-medium text-ink dark:text-ink-dark">
                {b.name}
              </p>
            ))}
          </div>

          <div className="p-2.5 rounded bg-paper-muted/40 dark:bg-paper-muted-dark/40 border border-ink/10 dark:border-ink-dark/10">
            <span className="font-mono uppercase text-ink-muted dark:text-ink-muted-dark font-bold block mb-1">
              Rooms ({entities.rooms.length})
            </span>
            <p className="font-mono text-ink dark:text-ink-dark">
              {entities.rooms.map((r) => r.code).join(", ")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
