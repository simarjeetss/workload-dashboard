"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { DependencyGraph } from "@/components/dependency-graph";
import { FilterBar } from "@/components/filter-bar";
import type { ViewMode } from "@/components/filter-bar";
import { InsightsPanel } from "@/components/insights-panel";
import { SprintSummary } from "@/components/sprint-summary";
import { TeamHeatmap } from "@/components/team-heatmap";
import { fetchDashboardData } from "@/lib/api-client";
import type { DashboardApiResponse } from "@/lib/types";

type DashboardClientProps = {
  initialData: DashboardApiResponse;
};

type MetricCardProps = {
  label: string;
  value: number;
  max: number;
  color: "rose" | "amber" | "sky" | "emerald";
  suffix?: string;
};

const colorTokens: Record<MetricCardProps["color"], { text: string; bar: string; bg: string }> = {
  rose:    { text: "text-rose-300",    bar: "bg-rose-400",    bg: "bg-rose-400/10" },
  amber:   { text: "text-amber-200",   bar: "bg-amber-300",   bg: "bg-amber-300/10" },
  sky:     { text: "text-sky-200",     bar: "bg-sky-400",     bg: "bg-sky-400/10" },
  emerald: { text: "text-emerald-200", bar: "bg-emerald-400", bg: "bg-emerald-400/10" },
};

function MetricCard({ label, value, max, color, suffix = "" }: MetricCardProps) {
  const tokens = colorTokens[color];
  const pct = Math.min(100, Math.round((value / max) * 100));

  return (
    <div className="rounded-[20px] border border-white/8 bg-white/[0.04] px-4 py-3">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className={`mt-2 text-2xl font-semibold ${tokens.text}`}>
        {value}<span className="ml-0.5 text-sm font-normal text-slate-500">{suffix}</span>
      </p>
      <div className={`mt-3 h-1.5 w-full overflow-hidden rounded-full ${tokens.bg}`}>
        <div
          className={`h-full rounded-full transition-all duration-700 ${tokens.bar}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function DashboardClient({ initialData }: DashboardClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [data, setData] = useState(initialData);
  const [activeTeamId, setActiveTeamId] = useState(initialData.selectedTeamId);
  const [activeSprintId, setActiveSprintId] = useState(initialData.selectedSprintId);
  const [viewMode, setViewMode] = useState<ViewMode>("tickets");
  const [error, setError] = useState<string | null>(null);
  const [didSucceed, setDidSucceed] = useState(false);

  useEffect(() => {
    setData(initialData);
    setActiveTeamId(initialData.selectedTeamId);
    setActiveSprintId(initialData.selectedSprintId);
  }, [initialData]);

  const selectedTeamSprints = useMemo(() => {
    return data.sprintMap[activeTeamId] ?? data.availableSprints;
  }, [activeTeamId, data.availableSprints, data.sprintMap]);

  const selectedTeamDefaultSprintId = selectedTeamSprints[0]?.id;

  useEffect(() => {
    const availableSprintIds = new Set(selectedTeamSprints.map((sprint) => sprint.id));

    if (!availableSprintIds.has(activeSprintId)) {
      setActiveSprintId(selectedTeamSprints[0]?.id ?? activeSprintId);
    }
  }, [activeSprintId, selectedTeamSprints]);

  const handleApply = useCallback(async (nextTeamId: string, nextSprintId: string) => {
    setError(null);
    setDidSucceed(false);

    startTransition(async () => {
      try {
        const nextData = await fetchDashboardData(nextTeamId, nextSprintId);
        setData(nextData);
        setDidSucceed(true);
        setTimeout(() => setDidSucceed(false), 2000);
        router.replace(`/?teamId=${nextData.selectedTeamId}&sprintId=${nextData.selectedSprintId}`);
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : "Unable to load dashboard data.");
      }
    });
  }, [router]);

  const handleTeamChange = useCallback(
    (nextTeamId: string) => {
      setActiveTeamId(nextTeamId);

      const fallbackSprintId = data.sprintMap[nextTeamId]?.[0]?.id;
      if (fallbackSprintId) {
        setActiveSprintId(fallbackSprintId);
      }
    },
    [data.sprintMap],
  );

  const handleSprintChange = useCallback((nextSprintId: string) => {
    setActiveSprintId(nextSprintId);
  }, []);

  useEffect(() => {
    const teamId = searchParams.get("teamId") ?? initialData.selectedTeamId;
    const sprintId = searchParams.get("sprintId") ?? initialData.selectedSprintId;

    if (teamId === data.selectedTeamId && sprintId === data.selectedSprintId) {
      return;
    }

    void handleApply(teamId, sprintId);
  }, [data.selectedSprintId, data.selectedTeamId, handleApply, initialData.selectedSprintId, initialData.selectedTeamId, searchParams]);

  return (
    <>
      {/* Full-page loading overlay while transition is in flight */}
      {isPending && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-start justify-center pt-8">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-3 shadow-2xl backdrop-blur-xl">
            <svg className="h-4 w-4 animate-spin text-sky-300" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            <span className="text-sm font-medium text-slate-200">Loading sprint data…</span>
          </div>
        </div>
      )}

      <header className="glass-panel noise-overlay ring-highlight relative overflow-hidden rounded-[28px] px-6 py-6 md:px-8 md:py-8">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* Subtle shimmer bar at top of card while loading */}
        {isPending && (
          <div className="absolute inset-x-0 top-0 h-0.5 overflow-hidden rounded-t-[28px]">
            <div className="h-full w-1/3 animate-[shimmer_1.2s_linear_infinite] bg-gradient-to-r from-transparent via-sky-300/60 to-transparent" />
          </div>
        )}

        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">Organisational Efficiency · Backend powered</p>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
                API live
              </span>
              <span className="rounded-full border border-sky-300/20 bg-sky-300/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-200">
                {data.meta.scenarioLabel}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="display-title text-4xl leading-none font-semibold tracking-[-0.05em] text-white md:text-6xl">
                {data.team.projectName} <span className="text-white/55">—</span> {data.sprint.name} workload analysis
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                Spot overload, blocker concentration, and sprint drag before they turn into missed deadlines.
              </p>
            </div>

            <FilterBar
              team={data.team.name}
              sprint={data.sprint.name}
              teamId={activeTeamId}
              sprintId={activeSprintId || selectedTeamDefaultSprintId || data.selectedSprintId}
              viewMode={viewMode}
              teams={data.availableTeams}
              sprints={selectedTeamSprints}
              isLoading={isPending}
              didSucceed={didSucceed}
              onTeamChange={handleTeamChange}
              onSprintChange={handleSprintChange}
              onViewModeChange={setViewMode}
              onApply={handleApply}
            />

            {error && (
              <p className="flex items-center gap-2 text-sm text-rose-300">
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </p>
            )}
          </div>

          <SprintSummary sprint={data.sprint} sprintHealthScore={data.meta.sprintHealthScore} />
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Burnout risk"
            value={data.metrics.burnoutRiskScore}
            max={100}
            color="rose"
            suffix="/100"
          />
          <MetricCard
            label="Blocker severity"
            value={data.metrics.blockerSeverityScore}
            max={100}
            color="amber"
            suffix="/100"
          />
          <MetricCard
            label="Review concentration"
            value={data.metrics.reviewLoadConcentration}
            max={20}
            color="sky"
            suffix=" reviews"
          />
          <MetricCard
            label="Cross-team signals"
            value={data.metrics.crossTeamDependencyCount}
            max={10}
            color="emerald"
            suffix=" deps"
          />
        </div>
      </header>

      <div className="dashboard-grid xl:grid-cols-[1.8fr_1fr]">
        <TeamHeatmap sprint={data.sprint} viewMode={viewMode} />
        <DependencyGraph sprint={data.sprint} />
      </div>

      <InsightsPanel
        sprint={data.sprint}
        team={data.team}
        insights={data.insights}
        alerts={data.alerts}
        recommendations={data.recommendations}
        trend={data.trend}
      />
    </>
  );
}