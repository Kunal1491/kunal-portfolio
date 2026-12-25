import { Download } from "lucide-react";
import type { ResumeAvailability } from "@/lib/resume";

interface ResumeButtonProps {
  resume: ResumeAvailability | null;
  variant?: "nav" | "hero" | "card";
  className?: string;
}

export function ResumeButton({
  resume,
  variant = "hero",
  className = "",
}: ResumeButtonProps) {
  if (!resume) {
    return null;
  }

  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400";

  const variantClasses: Record<
    NonNullable<ResumeButtonProps["variant"]>,
    string
  > = {
    nav: "rounded-lg border border-blue-400/35 bg-blue-500/15 px-3.5 py-2 text-xs text-blue-100 hover:bg-blue-500/25 hover:border-blue-400/60",
    hero: "rounded-xl border border-cobalt-500 bg-cobalt-600 px-5 py-3 text-sm text-white shadow-sm hover:-translate-y-0.5 hover:border-cobalt-400 hover:bg-cobalt-700 hover:shadow-md",
    card: "rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm text-slate-900 shadow-xs hover:border-cobalt-600 hover:text-cobalt-600",
  };

  return (
    <a
      href={resume.href}
      download={resume.downloadFilename}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`.trim()}
    >
      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{resume.label}</span>
    </a>
  );
}
