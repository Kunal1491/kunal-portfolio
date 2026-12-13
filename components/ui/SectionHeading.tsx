import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  headingId?: string;
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  headingId,
  action,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p
          className={`font-mono text-xs font-medium tracking-[0.18em] uppercase ${
            isDark ? "text-blue-400" : "text-cobalt-600"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className={`mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl ${
            isDark ? "text-slate-50" : "text-slate-900"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-3 text-base leading-relaxed sm:text-lg ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
