import { MapPin, Smartphone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import type { ResumeAvailability } from "@/lib/resume";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { HeroDeviceShowcase } from "@/components/ui/HeroDeviceShowcase";
import { ResumeButton } from "@/components/ui/ResumeButton";

interface HeroSectionProps {
  resume: ResumeAvailability | null;
}

export function HeroSection({ resume }: HeroSectionProps) {
  const { identity, hero, contact } = portfolioData;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#070c17] text-slate-50"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-cobalt-600/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          {/* Identity & location bar */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/35 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-300">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              {identity.title}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              {identity.locationShort}
            </span>
          </div>

          <p className="mt-6 font-mono text-sm font-semibold tracking-[0.14em] text-blue-400 uppercase">
            {identity.name}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
          >
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            {hero.supportingIntro}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {hero.description}
          </p>

          {/* Core mobile highlights */}
          <ul
            aria-label="Core mobile engineering highlights"
            className="mt-7 flex flex-wrap gap-2.5"
          >
            {hero.highlights.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-slate-700/80 bg-[#0e1629] px-3.5 py-1.5 font-mono text-xs font-medium text-slate-200"
              >
                {item}
              </li>
            ))}
            <li className="rounded-lg border border-slate-700/80 bg-[#0e1629] px-3.5 py-1.5 font-mono text-xs font-medium text-blue-300">
              {identity.experienceYears} Experience
            </li>
          </ul>

          {/* Primary & secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <ResumeButton resume={resume} variant="hero" />

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-transparent px-5 py-3 text-sm font-semibold text-slate-200 transition-colors duration-200 hover:border-blue-400/70 hover:bg-white/5 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right visual showcase */}
        <div className="lg:col-span-5">
          <HeroDeviceShowcase />
        </div>
      </div>
    </section>
  );
}
