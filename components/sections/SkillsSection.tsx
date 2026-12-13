import { Code2, Database, Smartphone, Wrench } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const GROUP_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Smartphone,
  backend: Database,
  tools: Wrench,
};

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Capabilities"
            title={skills.heading}
            description={skills.subheading}
            headingId="skills-heading"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {skills.groups.map((group) => {
              const Icon = GROUP_ICONS[group.id] ?? Code2;
              return (
                <article
                  key={group.id}
                  className="group rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 transition-all duration-200 hover:border-cobalt-600/45 hover:bg-white hover:shadow-sm sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {group.subtitle}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-cobalt-600 transition-colors duration-200 group-hover:border-cobalt-600/30 group-hover:bg-cobalt-600 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <ul
                    aria-label={group.title}
                    className="mt-6 flex flex-wrap gap-2.5"
                  >
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 shadow-2xs transition-colors duration-150 group-hover:border-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mr-2 h-1.5 w-1.5 rounded-full bg-cobalt-600"
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
