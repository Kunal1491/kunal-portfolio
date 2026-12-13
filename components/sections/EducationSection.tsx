import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-slate-800/80 bg-[#0b1222] py-16 text-slate-100 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="05 / Academic Background"
            title={education.heading}
            theme="dark"
            headingId="education-heading"
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {education.items.map((edu) => (
              <article
                key={edu.id}
                className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-[#0e1629] p-6 transition-colors duration-200 hover:border-blue-500/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-white sm:text-lg">
                      {edu.degree}
                    </h3>
                    <span className="rounded-md border border-slate-700 bg-[#070c17] px-2.5 py-0.5 font-mono text-xs font-medium text-blue-300">
                      {edu.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-300">
                    {edu.institution}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
