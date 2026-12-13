import { Check, Layers, Plug, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PILLAR_ICONS = [Layers, Plug, ShieldCheck] as const;

export function AboutSection() {
  const { about, identity } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200/80 bg-[#f8fafc] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left column */}
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="01 / Profile"
                title={about.heading}
                headingId="about-heading"
              />

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <dl className="grid grid-cols-2 gap-5">
                  <div>
                    <dt className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                      Experience
                    </dt>
                    <dd className="mt-1 text-lg font-bold text-slate-900">
                      {identity.experienceYears}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                      Location
                    </dt>
                    <dd className="mt-1 text-lg font-bold text-slate-900">
                      {identity.locationShort}
                    </dd>
                  </div>
                  <div className="col-span-2 border-t border-slate-100 pt-4">
                    <dt className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                      Target Opportunities
                    </dt>
                    <dd className="mt-2.5 flex flex-wrap gap-2">
                      {identity.targetRoles.map((role) => (
                        <span
                          key={role}
                          className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          <Check
                            className="h-3 w-3 text-cobalt-600"
                            aria-hidden="true"
                          />
                          {role}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right narrative & engineering pillars */}
            <div className="lg:col-span-7">
              <div className="space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {about.pillars.map((pillar, index) => {
                  const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-slate-200/90 bg-white p-5 transition-colors duration-200 hover:border-cobalt-600/40"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt-600/10 text-cobalt-600">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3.5 text-sm font-bold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {pillar.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
