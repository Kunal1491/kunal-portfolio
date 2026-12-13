import { Suspense } from "react";
import { Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

export function Footer() {
  const { identity, contact } = portfolioData;
  const hasEmail = Boolean(contact.email.trim());
  const hasGithub = Boolean(contact.githubUrl.trim());

  return (
    <footer className="mt-auto border-t border-slate-800 bg-[#070c17] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold tracking-tight text-white">
              {identity.name}
            </p>
            <p className="mt-1 text-sm text-slate-400">{identity.title}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kunal Nikam on LinkedIn"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0e1629] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-blue-400" />
              <span>LinkedIn</span>
            </a>

            {hasEmail ? (
              <a
                href={`mailto:${contact.email.trim()}`}
                aria-label="Email Kunal Nikam"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0e1629] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>Email</span>
              </a>
            ) : null}

            {hasGithub ? (
              <a
                href={contact.githubUrl.trim()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunal Nikam on GitHub"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0e1629] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-blue-400" />
                <span>GitHub</span>
              </a>
            ) : null}

            <BackToTopButton />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy;{" "}
            <Suspense fallback={<span>2026</span>}>
              <CopyrightYear />
            </Suspense>{" "}
            {identity.name}. All rights reserved.
          </p>
          <p>{identity.locationFull}</p>
        </div>
      </div>
    </footer>
  );
}
