// ============================================================================
// EDUCAST ALERTS FEED
// Chronological Before/After Cards, Broadcaster Signature & Delivery Status
// ============================================================================

"use client";

import React, { useState, useEffect } from "react";
import { mockDb } from "@/lib/db/mockDb";
import { ChangeEvent } from "@/lib/db/types";
import { CastStamp } from "@/components/CastStamp";
import { ArrowRight, Clock, CheckCheck } from "lucide-react";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<ChangeEvent[]>([]);

  useEffect(() => {
    setAlerts(mockDb.getAlertsFeed());
  }, []);

  const formatTimestamp = (iso: string) => {
    const diffMin = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
    if (diffMin <= 1) return "Just now";
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return new Date(iso).toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-dark tracking-tight">
            Alerts & Changes
          </h1>
          <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
            Official broadcasts sent to your batch via WhatsApp & SMS.
          </p>
        </div>

        <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-vermilion-light border border-vermilion/30 text-vermilion font-semibold">
          {alerts.length} broadcasts
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="p-8 text-center border border-dashed border-ink/20 dark:border-ink-dark/20 rounded-md">
          <p className="font-serif text-lg text-ink dark:text-ink-dark">All quiet.</p>
          <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
            No room changes or cancellations broadcast for your batch today.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => {
            const hasRoomChange = alert.change_type === "room_changed";
            const isCancelled = alert.change_type === "cancelled";

            return (
              <article
                key={alert.id}
                className="rounded-md border border-ink/15 dark:border-ink-dark/15 bg-paper-card dark:bg-paper-card-dark p-4 shadow-subtle transition-all"
              >
                {/* Header: Change Stamp + Timestamp */}
                <div className="flex items-center justify-between mb-3">
                  <CastStamp status={alert.change_type} />
                  <span className="font-mono text-[11px] text-ink-muted dark:text-ink-muted-dark flex items-center gap-1">
                    <Clock size={12} />
                    {formatTimestamp(alert.broadcast_at)}
                  </span>
                </div>

                {/* Before / After Transformation Card */}
                {hasRoomChange && (
                  <div className="my-3 p-3 rounded bg-paper-muted/60 dark:bg-paper-muted-dark/60 border border-ink/10 dark:border-ink-dark/10 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-ink-muted dark:text-ink-muted-dark block">
                        Was
                      </span>
                      <span className="font-mono text-sm line-through text-ink-muted dark:text-ink-muted-dark">
                        {alert.old_data.room_code || "Previous Room"}
                      </span>
                    </div>

                    <ArrowRight size={18} className="text-vermilion" />

                    <div className="text-right">
                      <span className="font-mono text-[10px] uppercase text-vermilion font-bold block">
                        Now In
                      </span>
                      <span className="font-mono text-base font-bold text-ink dark:text-ink-dark">
                        {alert.new_data.room_code || "New Room"}
                      </span>
                    </div>
                  </div>
                )}

                {isCancelled && (
                  <div className="my-2 p-2.5 rounded bg-red-50/60 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50">
                    <p className="font-sans text-xs text-red-900 dark:text-red-200 font-medium">
                      Class cancelled for today. Use the free gap for library or assignments.
                    </p>
                  </div>
                )}

                {/* Note */}
                {alert.note && (
                  <p className="font-sans text-xs text-ink dark:text-ink-dark leading-relaxed mb-3">
                    &ldquo;{alert.note}&rdquo;
                  </p>
                )}

                {/* Footer: Broadcaster info + Delivery Confirmation */}
                <div className="pt-2 border-t border-ink/10 dark:border-ink-dark/10 flex items-center justify-between text-[11px] font-mono text-ink-muted dark:text-ink-muted-dark">
                  <span>Sent by {alert.broadcaster_name || "Class Representative"}</span>
                  <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                    <CheckCheck size={13} /> Delivered
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
