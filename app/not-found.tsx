import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getResumeAvailability } from "@/lib/resume";

export default function NotFound() {
  const resume = getResumeAvailability();

  return (
    <>
      <Navbar resume={resume} />
      <main
        id="main-content"
        className="flex flex-1 items-center justify-center bg-[#f8fafc] px-4 py-24"
      >
        <div className="max-w-md text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cobalt-600 uppercase">
            404 — Page Not Found
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            This page could not be found.
          </h1>
          <p className="mt-4 text-base text-slate-600">
            The requested route does not exist or may have moved.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-cobalt-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Portfolio</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
