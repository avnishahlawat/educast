// ============================================================================
// EDUCAST OFFICIAL PORTAL LOGIN
// Role-Based Authentication: 13-Digit Roll Number (Student) or Faculty ID
// Department of Computer Science & Engineering
// ============================================================================

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { mockDb } from "@/lib/db/mockDb";
import { ArrowRight, Lock, KeyRound, GraduationCap, UserCheck, Shield } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [roleMode, setRoleMode] = useState<"student" | "faculty">("student");
  const [identifier, setIdentifier] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!identifier.trim()) {
      setErrorMsg(
        roleMode === "student"
          ? "Please enter your 13-digit University Roll Number."
          : "Please enter your Faculty ID."
      );
      return;
    }

    if (!password) {
      setErrorMsg("Please enter your password.");
      return;
    }

    setIsLoading(true);

    try {
      const res = mockDb.authenticate(identifier, password);
      if (res.success && res.user) {
        // Enforce role consistency if student vs faculty was chosen
        if (roleMode === "student" && res.user.role === "faculty") {
          setErrorMsg("This is a Faculty ID. Please switch to the Faculty tab to sign in.");
          setIsLoading(false);
          return;
        }
        if (roleMode === "faculty" && res.user.role === "student") {
          setErrorMsg("This is a Student Roll Number. Please switch to the Student tab to sign in.");
          setIsLoading(false);
          return;
        }

        router.push("/");
      } else {
        setErrorMsg(res.error || "Authentication failed. Check your ID and password.");
        setIsLoading(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred.");
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[82vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-paper-card dark:bg-paper-card-dark border border-ink/15 dark:border-ink-dark/15 rounded-md p-7 shadow-subtle animate-fade-in space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-2 mb-1">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded border border-vermilion text-vermilion">
              ED
            </span>
            <span className="font-serif text-2xl font-bold tracking-tight text-ink dark:text-ink-dark">
              Educast Portal
            </span>
          </div>
          <p className="font-sans text-xs text-ink-muted dark:text-ink-muted-dark">
            Department of Computer Science & Engineering
          </p>
        </div>

        {/* Role Selection Tabs: Student vs Faculty */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded bg-paper-muted/60 dark:bg-paper-muted-dark/60 border border-ink/10 dark:border-ink-dark/10">
          <button
            type="button"
            onClick={() => {
              setRoleMode("student");
              setIdentifier("");
              setPassword("");
              setErrorMsg(null);
            }}
            className={`py-2.5 rounded font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              roleMode === "student"
                ? "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark shadow-sm border border-ink/10 dark:border-ink-dark/10"
                : "text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark"
            }`}
          >
            <GraduationCap size={15} /> Student Portal
          </button>

          <button
            type="button"
            onClick={() => {
              setRoleMode("faculty");
              setIdentifier("");
              setPassword("");
              setErrorMsg(null);
            }}
            className={`py-2.5 rounded font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              roleMode === "faculty"
                ? "bg-paper-card dark:bg-paper-card-dark text-ink dark:text-ink-dark shadow-sm border border-ink/10 dark:border-ink-dark/10"
                : "text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark"
            }`}
          >
            <UserCheck size={15} /> Faculty Portal
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3 rounded bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 text-red-700 dark:text-red-300 font-sans text-xs leading-relaxed animate-fade-in">
            {errorMsg}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* User ID Field */}
          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1.5 font-medium">
              {roleMode === "student"
                ? "University Roll Number (13 Digits)"
                : "Official Faculty / Admin ID"}
            </label>
            <div className="relative">
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={
                  roleMode === "student"
                    ? "e.g. 2400320100289 (Student)"
                    : "e.g. PROF101, ASST318 or ADMIN001"
                }
                className="w-full h-11 px-3 pl-9 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-mono text-sm text-ink dark:text-ink-dark outline-none focus:border-ink dark:focus:border-ink-dark transition-colors"
                autoComplete="username"
                required
              />
              <KeyRound
                size={15}
                className="absolute left-3 top-3.5 text-ink-muted dark:text-ink-muted-dark"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark block mb-1.5 font-medium">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Default: password123"
                className="w-full h-11 px-3 pl-9 rounded border border-ink/20 dark:border-ink-dark/20 bg-paper dark:bg-paper-dark font-mono text-sm text-ink dark:text-ink-dark outline-none focus:border-ink dark:focus:border-ink-dark transition-colors"
                autoComplete="current-password"
                required
              />
              <Lock
                size={15}
                className="absolute left-3 top-3.5 text-ink-muted dark:text-ink-muted-dark"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 rounded bg-vermilion text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-vermilion-hover transition-all active:scale-[0.99] flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
          >
            {isLoading ? "Authenticating..." : `Sign In as ${roleMode === "student" ? "Student" : "Faculty / Admin"}`}
            <ArrowRight size={14} />
          </button>
        </form>

        {/* Security Notice */}
        <div className="pt-3 border-t border-ink/10 dark:border-ink-dark/10 flex items-center justify-between text-[11px] font-sans text-ink-muted dark:text-ink-muted-dark">
          <span className="flex items-center gap-1.5 font-mono text-[10px]">
            <Shield size={12} /> Secure Campus Auth
          </span>
          <span className="font-mono text-[10px]">ABES Engineering College</span>
        </div>
      </div>
    </div>
  );
}
