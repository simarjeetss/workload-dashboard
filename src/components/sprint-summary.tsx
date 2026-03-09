import type { SprintData } from "@/lib/types";
import { getSprintInsights } from "@/lib/mock-data";

type SprintSummaryProps = {
  sprint: SprintData;
  sprintHealthScore: number;
};

export function SprintSummary({ sprint, sprintHealthScore }: SprintSummaryProps) {
  const insights = getSprintInsights(sprint);

  const stats = [
    { label: "Velocity", value: `${sprint.velocity}%`, accent: "text-emerald-300" },
    { label: "Blocked", value: `${insights.blockedCount}`, accent: "text-rose-300" },
    { label: "In Progress", value: `${insights.inProgressCount}`, accent: "text-amber-200" },
    { label: "Health", value: `${sprintHealthScore}`, accent: "text-sky-200" },
  ];

  return (
    <div className="grid w-full max-w-md gap-3 sm:grid-cols-2 xl:max-w-[360px] xl:grid-cols-2">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-[22px] border border-white/9 bg-white/[0.045] px-4 py-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
          <p className={`mt-2 text-2xl font-semibold ${stat.accent}`}>{stat.value}</p>
        </div>
      ))}
    </div>
  );
}