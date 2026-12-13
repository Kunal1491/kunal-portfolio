import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import type { ResumeAvailability } from "@/lib/resume";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ContactSectionProps {
  resume: ResumeAvailability | null;
}

export function ContactSection({ resume }: ContactSectionProps) {
  const { contact, identity } = portfolioData;
  const hasEmail = Boolean(contact.email.trim());
  const hasGithub = Boolean(contact.githubUrl.trim());

  const primaryActionHref = hasEmail
    ? `mailto:${contact.email.trim()}`
    : contact.linkedinUrl;
  const primaryActionLabel = hasEmail ? "Send an Email" : "Connect on LinkedIn";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#f8fafc] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-12">
              {/* Left statement & primary CTA */}
              <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
                <SectionHeading
                  eyebrow="06 / Contact"
                  title={contact.heading}
                  description={contact.supportingText}
                  headingId="contact-heading"
                />

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={primaryActionHref}
                    target={hasEmail ? undefined : "_blank"}
                    rel={hasEmail ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-cobalt-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-cobalt-700"
                  >
                    {hasEmail ? (
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <LinkedInIcon className="h-4 w-4" />
                    )}
                    <span>{primaryActionLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {hasEmail ? (
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:border-cobalt-600 hover:text-cobalt-600"
                    >
                      <LinkedInIcon className="h-4 w-4 text-cobalt-600" />
                      <span>LinkedIn Profile</span>
                    </a>
                  ) : null}

                  <ResumeButton resume={resume} variant="card" />
                </div>
              </div>

              {/* Right direct channels & location */}
              <div className="border-t border-slate-200 bg-[#0b1222] p-8 text-slate-100 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-12">
                <h3 className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-400 uppercase">
                  Direct Channels
                </h3>

                <ul className="mt-6 space-y-4">
                  <li>
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-slate-800 bg-[#0e1629] px-4 py-3.5 transition-colors hover:border-blue-500/50"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                          <LinkedInIcon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-xs text-slate-400">
                            LinkedIn
                          </span>
                          <span className="block text-sm font-semibold text-white">
                            in/kunal-nikam-bbab8739
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400"
                        aria-hidden="true"
                      />
                    </a>
                  </li>

                  {hasEmail ? (
                    <li>
                      <a
                        href={`mailto:${contact.email.trim()}`}
                        className="group flex items-center justify-between rounded-xl border border-slate-800 bg-[#0e1629] px-4 py-3.5 transition-colors hover:border-blue-500/50"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                            <Mail className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-xs text-slate-400">
                              Email
                            </span>
                            <span className="block text-sm font-semibold text-white">
                              {contact.email.trim()}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ) : null}

                  {hasGithub ? (
                    <li>
                      <a
                        href={contact.githubUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-slate-800 bg-[#0e1629] px-4 py-3.5 transition-colors hover:border-blue-500/50"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                            <GitHubIcon className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block text-xs text-slate-400">
                              GitHub
                            </span>
                            <span className="block text-sm font-semibold text-white">
                              View Repositories
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ) : null}

                  <li className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-[#070c17] px-4 py-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-blue-400">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs text-slate-400">
                        Location
                      </span>
                      <span className="block text-sm font-semibold text-slate-100">
                        {identity.locationFull}
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
