"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CloudCog,
  Cpu,
  Layers,
  Smartphone,
  Wifi,
} from "lucide-react";

type StackTab = "flutter" | "react-native";

const STACK_PROFILES: Record<
  StackTab,
  {
    label: string;
    language: string;
    runtime: string;
    modules: { title: string; subtitle: string }[];
    platforms: string[];
  }
> = {
  flutter: {
    label: "Flutter",
    language: "Dart",
    runtime: "Cross-Platform Mobile Architecture",
    modules: [
      {
        title: "Offline-First Sync",
        subtitle: "Firebase Firestore local persistence & conflict-safe updates",
      },
      {
        title: "Field & Fleet Workflows",
        subtitle: "Inspection capture, dispatching, and driver status tracking",
      },
      {
        title: "Enterprise Integrations",
        subtitle: "REST APIs & Salesforce back-office synchronization",
      },
    ],
    platforms: ["Android", "iOS"],
  },
  "react-native": {
    label: "React Native",
    language: "JavaScript / TypeScript",
    runtime: "Cross-Platform Mobile Architecture",
    modules: [
      {
        title: "Healthcare Operations",
        subtitle: "Mobile workflows supporting workforce & daily operations",
      },
      {
        title: "Expo & Native Bridges",
        subtitle: "Platform-consistent UI across iOS and Android devices",
      },
      {
        title: "Connected Services",
        subtitle: "REST APIs, Firebase, Node.js, and Supabase integrations",
      },
    ],
    platforms: ["Android", "iOS"],
  },
};

export function HeroDeviceShowcase() {
  const [activeTab, setActiveTab] = useState<StackTab>("flutter");
  const current = STACK_PROFILES[activeTab];

  return (
    <div className="relative mx-auto w-full max-w-[340px] lg:ml-auto lg:mr-0">
      {/* Subtle focused cobalt halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2.75rem] bg-cobalt-600/12 blur-2xl"
      />

      {/* Architectural device frame */}
      <div className="relative rounded-[2.25rem] border border-slate-700/80 bg-[#0b1222] p-3 shadow-2xl shadow-black/60">
        {/* Inner screen */}
        <div className="overflow-hidden rounded-[1.75rem] border border-slate-800 bg-[#070c17]">
          {/* Device status bar */}
          <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-3">
            <span className="font-mono text-[11px] font-medium text-slate-400">
              {current.language}
            </span>
            <div
              aria-hidden="true"
              className="h-3.5 w-16 rounded-full bg-slate-800/90"
            />
            <div className="flex items-center gap-1.5 text-blue-400">
              <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold uppercase">
                2 Platforms
              </span>
            </div>
          </div>

          {/* Interactive stack switcher inside mockup */}
          <div className="p-4">
            <div
              role="tablist"
              aria-label="Mobile framework architecture preview"
              className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-800 bg-[#0b1222] p-1"
            >
              {(["flutter", "react-native"] as const).map((tabKey) => {
                const selected = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tabKey)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                      selected
                        ? "bg-cobalt-600 text-white shadow-xs"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {STACK_PROFILES[tabKey].label}
                  </button>
                );
              })}
            </div>

            {/* Screen header card */}
            <div className="mt-4 rounded-2xl border border-slate-800/90 bg-gradient-to-b from-[#111c33] to-[#0b1222] p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-300">
                  <Smartphone className="h-3 w-3" aria-hidden="true" />
                  {current.label}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {current.platforms.join(" • ")}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-semibold text-slate-100">
                {current.runtime}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Production engineering focus across UI, state, offline sync, and
                backend APIs.
              </p>
            </div>

            {/* Architecture layers */}
            <div className="mt-3 space-y-2.5">
              {current.modules.map((mod, index) => {
                const Icon =
                  index === 0 ? Layers : index === 1 ? Cpu : CloudCog;
                return (
                  <div
                    key={mod.title}
                    className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-[#0b1222]/90 p-3 transition-colors duration-150 hover:border-slate-700"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cobalt-600/15 text-blue-400">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-semibold text-slate-100">
                          {mod.title}
                        </p>
                        <CheckCircle2
                          className="h-3 w-3 shrink-0 text-blue-400"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                        {mod.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom bar */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
              <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                Conceptual Interface View
              </span>
              <span className="h-1 w-12 rounded-full bg-slate-700" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
