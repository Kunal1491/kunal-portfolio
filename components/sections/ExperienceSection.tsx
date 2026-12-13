import { Briefcase, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#09101e] py-20 text-slate-100 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Career History"
            title={experience.heading}
            description={experience.subheading}
            theme="dark"
            headingId="experience-heading"
          />
        </Reveal>

        <div className="relative mt-12">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-slate-800 sm:left-6"
          />

          <ol className="space-y-8">
            {experience.items.map((role, index) => (
              <li key={role.id} className="relative pl-12 sm:pl-16">
                {/* Timeline indicator node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-2 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-4 ${
                    role.isCurrent
                      ? "border-blue-400 bg-cobalt-600 shadow-[0_0_0_4px_rgba(37,99,235,0.2)]"
                      : "border-slate-600 bg-[#09101e]"
                  }`}
                />

                <Reveal delayMs={index * 60}>
                  <article className="rounded-2xl border border-slate-800/90 bg-[#0e1629] p-6 transition-colors duration-200 hover:border-blue-500/40 sm:p-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold text-white">
                            {role.designation}
                          </h3>
                          {role.isCurrent ? (
                            <span className="rounded-full border border-blue-400/35 bg-blue-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-300">
                              Current
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1.5 inline-flex items-center gap-2 text-base font-semibold text-blue-300">
                          <Briefcase
                            className="h-4 w-4 text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{role.company}</span>
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 text-xs text-slate-300 sm:items-end">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar
                            className="h-3.5 w-3.5 text-blue-400"
                            aria-hidden="true"
                          />
                          {role.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                          <MapPin
                            className="h-3.5 w-3.5 text-slate-400"
                            aria-hidden="true"
                          />
                          {role.location}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {role.description}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
