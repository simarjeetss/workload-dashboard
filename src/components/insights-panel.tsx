import type { AlertItem, Recommendation, SprintData, SprintInsights, TeamOption, TrendComparison } from "@/lib/types";

type InsightsPanelProps = {
  sprint: SprintData;
  team: TeamOption;
  insights: SprintInsights;
  alerts?: AlertItem[];
  recommendations?: Recommendation[];
  trend?: TrendComparison;
};

const severityDot: Record<string, string> = {
  critical: "bg-rose-400",
  high: "bg-rose-400",
  warning: "bg-amber-400",
  medium: "bg-amber-400",
  info: "bg-sky-400",
  low: "bg-emerald-400",
};

const severityText: Record<string, string> = {
  critical: "text-rose-300",
  high: "text-rose-300",
  warning: "text-amber-200",
  medium: "text-amber-200",
  info: "text-sky-200",
  low: "text-emerald-200",
};

function TrendPill({ delta, label }: { delta: number; label: string }) {
  const up = delta > 0;
  const neutral = delta === 0;
  const color = neutral ? "text-slate-400" : up ? "text-rose-300" : "text-emerald-300";
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-slate-400">{label}</span>
      <span className={`text-xs font-semibold tabular-nums ${color}`}>
        {neutral ? "—" : up ? `▲ +${delta}` : `▼ ${delta}`}
      </span>
    </div>
  );
}

export function InsightsPanel({ team, insights, alerts = [], recommendations = [], trend }: InsightsPanelProps) {
  const inProgressCount = insights.inProgressCount ?? 0;
  const blockedCount = insights.blockedCount ?? 0;

  // Velocity description
  const velocityLabel =
    trend && trend.velocityDelta < -5
      ? "significantly below"
      : trend && trend.velocityDelta < 0
        ? "slightly below"
        : trend && trend.velocityDelta > 5
          ? "above"
          : "on par with";

  return (
    <section className="glass-panel ring-highlight rounded-[28px] p-5 md:p-6">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow">Key insights & bottlenecks</p>
          <h2 className="mt-1.5 text-xl font-semibold text-white sm:text-2xl">Manager-ready talking points</h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {inProgressCount > 0 && (
            <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 font-semibold text-sky-300">
              {inProgressCount} in progress
            </span>
          )}
          {blockedCount > 0 && (
            <span className="rounded-full border border-rose-400/20 bg-rose-400/10 px-3 py-1 font-semibold text-rose-300">
              {blockedCount} blocked
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {/* Card 1 — Overloaded members */}
        <article className="flex flex-col rounded-[22px] border border-white/8 bg-white/[0.04] p-5">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Overloaded Members</h3>
          <div className="mt-4 flex flex-col gap-3">
            {insights.overloadMembers.length === 0 ? (
              <p className="text-sm text-slate-500">No overloaded members this sprint. 🎉</p>
            ) : (
              insights.overloadMembers.map(({ member, average, peak }) => {
                const pct = Math.min(Math.round(((peak ?? average) / 7) * 100), 100);
                return (
                  <div key={member.id}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-1">
                      <span className="text-sm font-semibold text-white">{member.name}</span>
                      <span className="text-xs text-slate-500">{peak ?? average} pk / {average} avg</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full transition-all ${pct >= 85 ? "bg-rose-400" : pct >= 65 ? "bg-amber-400" : "bg-emerald-400"}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[10px] text-slate-500">{member.role ?? "Engineer"} · {pct}% capacity</p>
                  </div>
                );
              })
            )}
          </div>
        </article>

        {/* Card 2 — Critical dependencies */}
        <article className="flex flex-col rounded-[22px] border border-white/8 bg-white/[0.04] p-5">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Critical Dependencies</h3>
          <div className="mt-4 flex-1">
            {insights.bottleneck ? (
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rose-400" />
                  <p className="text-sm leading-6 text-slate-300">
                    <span className="font-semibold text-white">{insights.bottleneck.name}</span>{" "}
                    is blocking{" "}
                    <span className="inline-flex items-center rounded-full border border-rose-400/20 bg-rose-400/10 px-1.5 py-0.5 text-xs font-bold text-rose-300">
                      {insights.blockerCount}
                    </span>{" "}
                    downstream task{insights.blockerCount === 1 ? "" : "s"} in{" "}
                    <span className="font-semibold text-white">{team.name}</span>.
                  </p>
                </div>
                {blockedCount > 0 && (
                  <div className="flex items-start gap-2">
                    <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                    <p className="text-sm leading-6 text-slate-300">
                      {blockedCount} ticket{blockedCount === 1 ? "" : "s"} waiting on external unblocking.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-start gap-2">
                <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                <p className="text-sm leading-6 text-slate-300">No critical blocking dependencies detected this sprint.</p>
              </div>
            )}
          </div>
        </article>

        {/* Card 3 — Workflow efficiency */}
        <article className="flex flex-col rounded-[22px] border border-white/8 bg-white/[0.04] p-5">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Workflow Efficiency</h3>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
            <p>
              Sprint velocity is{" "}
              <span className={`font-semibold ${velocityLabel === "above" ? "text-emerald-300" : velocityLabel === "on par with" ? "text-sky-300" : "text-amber-300"}`}>
                {velocityLabel} average
              </span>
              {blockedCount > 0
                ? ` — ${blockedCount} blocked ticket${blockedCount === 1 ? "" : "s"} contributing to slowdown.`
                : " with no active blockers."}
            </p>
            {insights.overloadMembers.length > 0 && (
              <p className="text-slate-400">
                Review ownership concentrated on{" "}
                <span className="font-semibold text-white">{insights.overloadMembers[0].member.name}</span>{" "}
                — consider redistributing.
              </p>
            )}
          </div>
        </article>

        {/* Card 4 — Recommendations */}
        <article className="flex flex-col rounded-[22px] border border-white/8 bg-white/[0.04] p-5">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Recommendations</h3>
          <div className="mt-4 flex flex-col gap-3">
            {recommendations.slice(0, 3).map((rec) => (
              <div key={rec.id} className="flex items-start gap-2">
                <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${severityDot[rec.severity] ?? "bg-slate-400"}`} />
                <div>
                  <p className={`text-sm font-semibold ${severityText[rec.severity] ?? "text-slate-300"}`}>{rec.title}</p>
                  <p className="text-xs leading-5 text-slate-400">{rec.action}</p>
                </div>
              </div>
            ))}
            {recommendations.length === 0 && (
              <p className="text-sm text-slate-500">No recommendations for this sprint.</p>
            )}
          </div>
        </article>

        {/* Card 5 — Alerts & trend */}
        <article className="flex flex-col rounded-[22px] border border-white/8 bg-white/[0.04] p-5">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400">Alerts & Trend</h3>
          <div className="mt-4 flex flex-col gap-3">
            {alerts.slice(0, 2).map((alert) => (
              <div key={alert.id} className="flex items-start gap-2">
                <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${severityDot[alert.severity] ?? "bg-slate-400"}`} />
                <div>
                  <p className={`text-sm font-semibold ${severityText[alert.severity] ?? "text-slate-300"}`}>{alert.title}</p>
                  <p className="text-xs leading-5 text-slate-400">{alert.detail}</p>
                </div>
              </div>
            ))}
            {alerts.length === 0 && (
              <p className="text-sm text-slate-500">No active alerts.</p>
            )}
          </div>
          {trend && (
            <div className="mt-4 space-y-2 border-t border-white/8 pt-4">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">vs. previous sprint</p>
              <TrendPill delta={trend.velocityDelta} label="Velocity" />
              <TrendPill delta={trend.blockedDelta} label="Blocked tickets" />
              <TrendPill delta={trend.overloadDelta} label="Overloaded members" />
            </div>
          )}
        </article>
      </div>
    </section>
  );
}