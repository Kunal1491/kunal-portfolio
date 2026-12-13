"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      aria-label="Back to top"
      className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0e1629] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white"
    >
      <span>Back to top</span>
      <ArrowUp className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
    </button>
  );
}
