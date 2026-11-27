// ============================================================================
// EDUCAST ONBOARDING SCREEN (<40s Signup)
// College -> Batch -> Phone OTP -> Channel -> Reminder Style
// ============================================================================

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { mockDb } from "@/lib/db/mockDb";
import { NotificationChannel, ReminderStyle } from "@/lib/db/types";
import { ArrowRight, Check } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);

  // Form State
  const [collegeCode, setCollegeCode] = useState<string>("NITB");
  const [batchCode, setBatchCode] = useState<string>("CSE-5B");
  const [name, setName] = useState<string>("Aarav Patel");
  const [phone, setPhone] = useState<string>("+91 98123 45678");
  const [otp, setOtp] = useState<string>("4821");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [channel, setChannel] = useState<NotificationChannel>("whatsapp");
  const [reminderStyle, setReminderStyle] = useState<ReminderStyle>("balanced");

  const handleSendOtp = () => {
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    setStep(3);
  };

  const handleFinish = () => {
    mockDb.updateUser({
      name,
      phone,
      channel,
      reminder_style: reminderStyle,
    });
    mockDb.establishSession();
    router.push("/");
  };

  return (
    <div className="w-full min-h-[85vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-paper-card dark:bg-paper-card-dark border border-ink/15 dark:border-ink-dark/15 rounded-md p-6 shadow-subtle animate-fade-in">
        {/* Progress Step Indicator */}
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-ink/10 dark:border-ink-dark/10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded border border-vermilion text-vermilion">
              ED
            </span>
            <span className="font-serif text-lg font-bold text-ink dark:text-ink-dark">
              Educast
            </span>
          </div>

          <span className="font-mono text-xs text-ink-muted dark:text-ink-muted-dark">
            Step {step} of 3
          </span>
        </div>

        {/* STEP 1: College & Batch */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink dark:text-ink-dark">
                Find your timetable
              </h2>
              <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
                Select your institution and section to link your live class schedule.
              </p>
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                College / Institute
              </label>
              <select
                value={collegeCode}
                onChange={(e) => setCollegeCode(e.target.value)}
                className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-sm text-ink dark:text-ink-dark outline-none focus:border-ink"
              >
                <option value="NITB">National Institute of Technology, Bangalore</option>
                <option value="IITD">Indian Institute of Technology, Delhi</option>
                <option value="BITS">Birla Institute of Technology & Science, Pilani</option>
              </select>
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                Batch / Section
              </label>
              <select
                value={batchCode}
                onChange={(e) => setBatchCode(e.target.value)}
                className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-sm text-ink dark:text-ink-dark outline-none focus:border-ink"
              >
                <option value="CSE-5B">B.Tech CSE — 5th Semester (Section B)</option>
                <option value="ECE-5A">B.Tech ECE — 5th Semester (Section A)</option>
              </select>
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                Your Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Patel"
                className="w-full h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-sans text-sm text-ink dark:text-ink-dark outline-none focus:border-ink"
              />
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full h-11 rounded bg-ink dark:bg-ink-dark text-paper dark:text-paper-dark font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all mt-4"
            >
              Continue <ArrowRight size={14} />
            </button>
          </div>
        )}

        {/* STEP 2: Phone & OTP */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink dark:text-ink-dark">
                Phone Verification
              </h2>
              <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
                Zero passwords. We send timely alerts directly to your WhatsApp / SMS.
              </p>
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1">
                Mobile Number (India +91)
              </label>
              <div className="flex gap-2">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98123 45678"
                  className="flex-1 h-11 px-3 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-mono text-sm text-ink dark:text-ink-dark outline-none focus:border-ink"
                />
                {!otpSent && (
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    className="px-3 h-11 rounded border border-ink/20 dark:border-ink-dark/20 font-mono text-xs font-semibold hover:border-ink transition-colors"
                  >
                    Send OTP
                  </button>
                )}
              </div>
            </div>

            {otpSent && (
              <div className="p-3 rounded bg-paper-muted/50 dark:bg-paper-muted-dark/50 border border-ink/10 dark:border-ink-dark/10 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark">
                    Enter 4-Digit OTP
                  </label>
                  <span className="font-mono text-[10px] text-vermilion">Demo OTP: 4821</span>
                </div>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={4}
                  className="w-full h-11 px-3 text-center tracking-[8px] font-mono text-lg font-bold rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark text-ink dark:text-ink-dark outline-none focus:border-ink"
                />
              </div>
            )}

            <button
              onClick={handleVerifyOtp}
              disabled={!otpSent}
              className={`w-full h-11 rounded font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all mt-4 ${
                otpSent
                  ? "bg-ink dark:bg-ink-dark text-paper dark:text-paper-dark hover:opacity-90 active:scale-[0.99]"
                  : "bg-ink/20 text-ink/40 cursor-not-allowed"
              }`}
            >
              Verify & Proceed <Check size={14} />
            </button>
          </div>
        )}

        {/* STEP 3: Notification Channel & Reminder Style */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink dark:text-ink-dark">
                How should we notify you?
              </h2>
              <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1">
                Choose where you read reminders first. Change anytime.
              </p>
            </div>

            {/* Channel Options */}
            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-2">
                Primary Channel
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "whatsapp", label: "WhatsApp", sub: "Most reliable" },
                  { id: "sms", label: "SMS", sub: "Offline GSM" },
                  { id: "push", label: "Push", sub: "In-browser" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setChannel(item.id as NotificationChannel)}
                    className={`p-2.5 rounded border text-left transition-all ${
                      channel === item.id
                        ? "border-vermilion bg-vermilion-light text-vermilion font-bold"
                        : "border-ink/15 dark:border-ink-dark/15 text-ink dark:text-ink-dark hover:border-ink/30"
                    }`}
                  >
                    <span className="font-mono text-xs block">{item.label}</span>
                    <span className="font-sans text-[10px] opacity-75 block">{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Reminder Cadence */}
            <div>
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-2">
                Reminder Cadence
              </label>
              <div className="space-y-2">
                {[
                  {
                    id: "early_bird",
                    title: "Early Bird (T-45m & T-15m)",
                    desc: "For hostelers who like taking their time and grabbing coffee.",
                  },
                  {
                    id: "balanced",
                    title: "Balanced (T-30m, T-10m & Starting now)",
                    desc: "Recommended. Two heads-up reminders and one bell chime.",
                  },
                  {
                    id: "last_call",
                    title: "Last Call (T-15m & Starting now)",
                    desc: "Only when it is genuinely time to sprint to class.",
                  },
                ].map((style) => (
                  <label
                    key={style.id}
                    onClick={() => setReminderStyle(style.id as ReminderStyle)}
                    className={`block p-3 rounded border cursor-pointer transition-all ${
                      reminderStyle === style.id
                        ? "border-ink dark:border-ink-dark bg-paper-muted/60 dark:bg-paper-muted-dark/60 font-semibold"
                        : "border-ink/15 dark:border-ink-dark/15 hover:border-ink/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-sm text-ink dark:text-ink-dark">
                        {style.title}
                      </span>
                      {reminderStyle === style.id && <Check size={14} className="text-vermilion" />}
                    </div>
                    <span className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark mt-1 block">
                      {style.desc}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={handleFinish}
              className="w-full h-12 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-vermilion-hover transition-transform active:scale-[0.99] flex items-center justify-center gap-2 mt-4 shadow-md"
            >
              Open Living Timetable <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
