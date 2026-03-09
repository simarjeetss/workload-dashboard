import type { SprintOption, TeamOption } from "@/lib/types";

export type ViewMode = "tickets" | "story-points";

type FilterBarProps = {
  team: string;
  sprint: string;
  teamId: string;
  sprintId: string;
  viewMode: ViewMode;
  teams: TeamOption[];
  sprints: SprintOption[];
  isLoading?: boolean;
  didSucceed?: boolean;
  onTeamChange?: (teamId: string) => void;
  onSprintChange?: (sprintId: string) => void;
  onViewModeChange?: (mode: ViewMode) => void;
  onApply?: (teamId: string, sprintId: string) => void;
};

const tabs: { label: string; value: ViewMode }[] = [
  { label: "Ticket Count", value: "tickets" },
  { label: "Story Points", value: "story-points" },
];

export function FilterBar({
  teamId,
  sprintId,
  viewMode,
  teams,
  sprints,
  isLoading = false,
  didSucceed = false,
  onTeamChange,
  onSprintChange,
  onViewModeChange,
  onApply,
}: FilterBarProps) {
  const isInteractive = Boolean(onApply);

  return (
    <form
      className="grid gap-4 md:grid-cols-[1fr_1fr_auto]"
      action={isInteractive ? undefined : "/"}
      onSubmit={(event) => {
        if (!onApply) return;
        event.preventDefault();
        onApply(teamId, sprintId);
      }}
    >
      <label className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Select Team</span>
        <div className="glass-panel rounded-2xl px-4 py-1 text-sm text-slate-200">
          <select
            name="teamId"
            value={teamId}
            onChange={(event) => onTeamChange?.(event.target.value)}
            className="w-full bg-transparent py-2 outline-none"
          >
            {teams.map((team) => (
              <option key={team.id} value={team.id} className="bg-slate-950 text-white">
                {team.name}
              </option>
            ))}
          </select>
        </div>
      </label>

      <label className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Select Sprint</span>
        <div className="glass-panel rounded-2xl px-4 py-1 text-sm text-slate-200">
          <select
            name="sprintId"
            value={sprintId}
            onChange={(event) => onSprintChange?.(event.target.value)}
            className="w-full bg-transparent py-2 outline-none"
          >
            {sprints.map((sprint) => (
              <option key={sprint.id} value={sprint.id} className="bg-slate-950 text-white">
                {sprint.name}
              </option>
            ))}
          </select>
        </div>
      </label>

      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">View By</span>
        <div className="flex items-center gap-3">
          <div className="glass-panel inline-flex rounded-2xl p-1">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => onViewModeChange?.(tab.value)}
                className={`rounded-xl px-4 py-3 text-sm transition ${
                  viewMode === tab.value
                    ? "bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-950 transition disabled:cursor-wait disabled:opacity-70 ${
              didSucceed ? "bg-emerald-300 hover:bg-emerald-200" : "bg-sky-300 hover:bg-sky-200"
            }`}
          >
            {isLoading ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Loading…
              </>
            ) : didSucceed ? (
              <>
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Applied
              </>
            ) : (
              "Apply"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}