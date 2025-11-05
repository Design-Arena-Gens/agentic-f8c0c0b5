"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BellRing,
  Flame,
  LineChart,
  Sparkles,
  Star,
  SunMedium
} from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { GaugeRing } from "@/components/GaugeRing";
import { StatusHeader } from "@/components/StatusHeader";
import { TrendSparkline } from "@/components/TrendSparkline";
import {
  achievements,
  coachingMoments,
  journalPrompts,
  learnModules,
  metrics,
  performanceHighlights,
  quickActions,
  streaks,
  timeline
} from "@/data/mockData";

const gradientByMetric = {
  readiness: "from-primary-500/90 via-primary-600/90 to-primary-700/80",
  focus: "from-accent-500/90 via-accent-600/90 to-accent-700/80"
};

export function MobileDashboard() {
  const [activeMetric, setActiveMetric] = useState<"readiness" | "focus">("readiness");
  const [selectedHighlight, setSelectedHighlight] = useState(performanceHighlights[0].id);

  const activeHighlight = useMemo(
    () => performanceHighlights.find((item) => item.id === selectedHighlight) ?? performanceHighlights[0],
    [selectedHighlight]
  );

  const activeMetricData = metrics[activeMetric];

  return (
    <div className="relative mx-auto flex min-h-screen max-w-md flex-col gap-5 pb-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-[-40%] top-[-20%] h-72 w-72 rounded-full bg-accent-500/40 blur-3xl" />
        <div className="absolute left-[-30%] top-[25%] h-72 w-72 rounded-full bg-primary-500/30 blur-3xl" />
      </div>

      <StatusHeader />

      <section className="mx-4 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/5 px-6 py-6 shadow-soft" id="profile">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50">Friday</p>
            <h1 className="mt-1 text-2xl font-semibold">PulseFlow</h1>
            <p className="text-sm text-white/60">Intentional momentum for Ava Chen</p>
          </div>
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700">
            <Sparkles className="h-7 w-7 text-white" />
            <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-semibold text-primary-600 shadow-lg">
              4
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setActiveMetric("readiness")}
            className={`rounded-2xl border px-4 py-3 text-left transition ${
              activeMetric === "readiness"
                ? "border-white/30 bg-white/15"
                : "border-white/5 bg-white/5 hover:border-white/15"
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-white/50">Body</span>
            <p className="mt-2 text-lg font-semibold text-white">Readiness {metrics.readiness.score}</p>
            <p className="text-xs text-white/60">Sleep + recovery</p>
          </button>

          <button
            type="button"
            onClick={() => setActiveMetric("focus")}
            className={`rounded-2xl border px-4 py-3 text-left transition ${
              activeMetric === "focus"
                ? "border-white/30 bg-white/15"
                : "border-white/5 bg-white/5 hover:border-white/15"
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-white/50">Mind</span>
            <p className="mt-2 text-lg font-semibold text-white">Focus {metrics.focus.score}</p>
            <p className="text-xs text-white/60">Context + clarity</p>
          </button>
        </div>
      </section>

      <section className="mx-4 space-y-4" id="metrics">
        <div
          className={`relative overflow-hidden rounded-3xl border border-white/10 p-5 shadow-xl transition`}
        >
          <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${gradientByMetric[activeMetric]} opacity-80`} />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">Prime your day</p>
              <h2 className="mt-2 text-2xl font-semibold">{activeMetricData.label}</h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/70">
              <SunMedium className="h-4 w-4" />
              Optimal window 9a - 2p
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <GaugeRing
              value={activeMetricData.score}
              label={activeMetricData.label}
              accent={activeMetric === "focus" ? "#fb923c" : "#6366f1"}
            />
            <div className="flex flex-1 flex-col gap-4 pl-6">
              {activeMetricData.breakdown.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                  <div>
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="text-xs text-white/60">{item.value >= 75 ? "Optimal" : "Watch"}</p>
                  </div>
                  <span className="text-lg font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {performanceHighlights.map((highlight) => (
            <button
              type="button"
              key={highlight.id}
              onClick={() => setSelectedHighlight(highlight.id)}
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition ${
                selectedHighlight === highlight.id
                  ? "border-white/30 bg-white/15"
                  : "border-white/5 bg-white/5 hover:border-white/15"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <LineChart className="h-6 w-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold">{highlight.title}</p>
                  <p className="text-xs text-white/60">+{highlight.delta}% vs last week</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-lg font-semibold">{highlight.value}</span>
                <div className="mt-1 w-20">
                  <TrendSparkline data={highlight.trend} color={highlight.id === "recovery" ? "#34d399" : "#a5b4fc"} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-4 space-y-4" id="coach">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Quick Actions</h2>
          <button className="flex items-center gap-1 text-xs font-semibold text-accent-200">
            View all <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-white/20 hover:bg-white/10"
            >
              <span className="text-2xl">{action.icon}</span>
              <p className="mt-3 text-sm font-semibold">{action.label}</p>
              <p className="text-xs text-white/60">{action.description}</p>
              <span className="mt-3 inline-flex items-center text-xs font-semibold uppercase tracking-widest text-white/50">
                {action.accent}
              </span>
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {coachingMoments.map((moment) => (
            <div
              key={moment.id}
              className={`rounded-3xl border border-white/10 bg-gradient-to-br ${moment.gradient} p-5`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/70">Adaptive coach</p>
                  <h3 className="mt-2 text-xl font-semibold">{moment.title}</h3>
                  <p className="text-sm text-white/70">{moment.subtitle}</p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-sm font-semibold text-white">
                  {moment.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-4 space-y-4" id="plan">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Momentum timeline</h2>
          <span className="flex items-center gap-1 text-xs text-white/60">
            <BellRing className="h-4 w-4" /> Sync
          </span>
        </div>
        <div className="space-y-3">
          {timeline.map((item) => (
            <div key={item.id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-white/10 text-sm font-semibold text-white">
                {item.time}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-xs text-white/60">{item.subtitle}</p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-white/40">
                {item.status === "up-next" ? "Up next" : "Scheduled"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-4 space-y-4" id="growth">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Momentum streaks</h2>
          <Flame className="h-5 w-5 text-accent-300" />
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {streaks.map((item) => (
            <div key={item.id} className="min-w-[140px] rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-widest text-white/50">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold">{item.days}</p>
              <p className="text-xs text-white/50">days</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {achievements.map((item) => (
            <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-start gap-3">
                <Star className="mt-1 h-5 w-5 text-yellow-300" />
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-white/60">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-4 space-y-4" id="journal">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Journal & Learn</h2>
          <Sparkles className="h-5 w-5 text-accent-200" />
        </div>
        <div className="space-y-3">
          {journalPrompts.map((prompt) => (
            <div key={prompt.id} className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50">{prompt.title}</p>
                <p className="text-sm font-semibold">{prompt.prompt}</p>
              </div>
              <textarea
                rows={3}
                placeholder={prompt.placeholder}
                className="w-full rounded-xl border border-white/10 bg-black/20 p-3 text-sm text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
              />
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {learnModules.map((module) => (
            <div key={module.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
              <div>
                <p className="text-sm font-semibold">{module.title}</p>
                <p className="text-xs text-white/60">{module.duration}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-[10px] uppercase tracking-widest text-white/40">
                  {module.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-2 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <button className="rounded-full bg-accent-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-black shadow-lg">
                Start
              </button>
            </div>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
