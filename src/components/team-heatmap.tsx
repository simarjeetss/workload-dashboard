import { Fragment } from "react";

import type { DayKey, SprintData, WorkloadEntry } from "@/lib/types";
import type { ViewMode } from "@/components/filter-bar";
import { dayLabels, getLoadTone } from "@/lib/mock-data";

type TeamHeatmapProps = {
  sprint: SprintData;
  viewMode?: ViewMode;
};

const toneMap: Record<string, string> = {
  low: "bg-[#c9f0c3] text-[#12301d]",
  medium: "bg-[#f4e084] text-[#463500]",
  high: "bg-[#ffb458] text-[#4f2200]",
  critical: "bg-[#ff4747] text-white",
};

const legend = [
  { label: "Low", tone: "low" },
  { label: "Medium", tone: "medium" },
  { label: "High", tone: "high" },
  { label: "Potential overload", tone: "critical" },
];

export function TeamHeatmap({ sprint, viewMode = "tickets" }: TeamHeatmapProps) {
  const isStoryPoints = viewMode === "story-points";

  /** Returns the cell value depending on view mode.
   *  Ticket count: raw workload value.
   *  Story points: sum of storyPoints for tickets assigned to this member on this day
   *  (approximated as average story points × ticket count, since workload is day-bucketed). */
  function getCellValue(entry: WorkloadEntry, day: DayKey): number {
    if (!isStoryPoints) return entry.values[day];
    const memberTickets = sprint.tickets.filter((t) => t.assigneeId === entry.memberId);
    const avgSp = memberTickets.length > 0
      ? memberTickets.reduce((sum, t) => sum + t.storyPoints, 0) / memberTickets.length
      : 1;
    return Math.round(entry.values[day] * avgSp);
  }

  return (
    <section className="glass-panel noise-overlay ring-highlight overflow-hidden rounded-[28px] p-5 md:p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Team workload heatmap</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            {isStoryPoints ? "Story points" : "Ticket count"} by assignee × day
          </h2>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-400">
          {isStoryPoints ? "SP" : "Tickets"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <div className="grid min-w-[720px] grid-cols-[150px_repeat(5,minmax(80px,1fr))] items-center gap-px rounded-[24px] border border-white/8 bg-white/8 p-px">
          <div className="bg-transparent" />
          {dayLabels.map((day) => (
            <div key={day} className="bg-transparent px-4 pb-3 pt-2 text-center text-lg text-slate-200">
              {day}
            </div>
          ))}

          {sprint.workload.map((entry: WorkloadEntry) => {
            const member = sprint.members.find((item) => item.id === entry.memberId)!;

            return (
              <Fragment key={member.id}>
                <div
                  key={`${member.id}-label`}
                  className="flex h-[74px] items-center gap-3 rounded-l-[20px] bg-white/[0.04] px-4"
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${member.avatarHue} text-sm font-bold text-slate-950`}>
                    {member.initials}
                  </div>
                  <div>
                    <p className="text-lg text-white">{member.name}</p>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{member.role}</p>
                  </div>
                </div>

                {dayLabels.map((day: DayKey, dayIndex) => {
                  const rawValue = entry.values[day];
                  const displayValue = getCellValue(entry, day);
                  const tone = getLoadTone(rawValue);
                  const radiusClass = dayIndex === dayLabels.length - 1 ? "rounded-r-[20px]" : "";

                  return (
                    <div
                      key={`${member.id}-${day}`}
                      className={`flex h-[74px] items-center justify-center text-2xl font-semibold ${toneMap[tone]} ${radiusClass}`}
                    >
                      {isStoryPoints ? displayValue : rawValue >= 7 ? "7+" : rawValue}
                    </div>
                  );
                })}
              </Fragment>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-300">
        {legend.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className={`h-4 w-4 rounded-md ${toneMap[item.tone]}`} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}