// ============================================================================
// EDUCAST FOOTER COMPONENT
// ABESEC Ghaziabad · Full Stack Development Project Submission
// ============================================================================

"use client";

import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-12 pt-8 pb-10 border-t border-ink/10 dark:border-ink-dark/10 bg-paper-card/40 dark:bg-paper-card-dark/40 text-center text-xs font-sans text-ink-muted dark:text-ink-muted-dark">
      <div className="max-w-xl mx-auto px-4 space-y-2.5">
        {/* Project Authorship */}
        <div className="font-mono text-[11px] text-ink dark:text-ink-dark leading-relaxed">
          <span className="text-ink-muted dark:text-ink-muted-dark">Developed & Maintained By: </span>
          <strong className="text-ink dark:text-ink-dark font-bold">Avnish Kumar</strong>
          <span className="mx-1 text-vermilion font-bold">·</span>
          <strong className="text-ink dark:text-ink-dark font-bold">Ayush Krishna Sharma</strong>
          <span className="mx-1 text-vermilion font-bold">·</span>
          <span className="font-semibold text-vermilion">CSE-15 (Computer Science & Engineering)</span>
        </div>

        {/* Team Banner */}
        <div className="font-mono text-[10px] tracking-wider uppercase font-bold text-ink-muted/80 dark:text-ink-muted-dark/80">
          Full Stack Development Team
        </div>

        {/* Institution Copyright */}
        <div className="font-mono text-[10px] text-ink-muted/70 dark:text-ink-muted-dark/70 pt-1">
          © 2026 ABESEC Ghaziabad. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
