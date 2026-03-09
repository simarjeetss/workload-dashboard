export type DayKey = "Mon 12" | "Tue 13" | "Wed 14" | "Thu 15" | "Fri 16";

export type TicketStatus = "In Progress" | "Blocked" | "Review" | "Done";

export type Member = {
  id: string;
  name: string;
  initials: string;
  role: string;
  avatarHue: string;
};

export type WorkloadEntry = {
  memberId: string;
  values: Record<DayKey, number>;
};

export type Dependency = {
  id: string;
  from: string;
  to: string;
  type: "blocking" | "waiting";
  label: string;
};

export type Ticket = {
  id: string;
  title: string;
  assigneeId: string;
  status: TicketStatus;
  storyPoints: number;
  priority?: "Low" | "Medium" | "High" | "Critical";
  reviewerId?: string;
  blockedDays?: number;
  cycleTimeDays?: number;
  ticketType?: "Bug" | "Story" | "Task";
};

export type SprintData = {
  id: string;
  name: string;
  dates: string;
  velocity: number;
  scenarioId?: string;
  scenarioLabel?: string;
  members: Member[];
  workload: WorkloadEntry[];
  dependencies: Dependency[];
  tickets: Ticket[];
};

export type TeamData = {
  id: string;
  name: string;
  projectName: string;
  sprints: SprintData[];
};

export type DerivedMemberLoad = {
  member: Member;
  total: number;
  average: number;
  peak: number;
};

export type SprintInsights = {
  overloadMembers: DerivedMemberLoad[];
  bottleneck?: Member;
  blockerCount: number;
  blockedCount: number;
  inProgressCount: number;
};

export type Recommendation = {
  id: string;
  title: string;
  action: string;
  severity: "low" | "medium" | "high";
  owner?: string;
};

export type AlertItem = {
  id: string;
  title: string;
  detail: string;
  severity: "info" | "warning" | "critical";
};

export type TrendComparison = {
  velocityDelta: number;
  blockedDelta: number;
  overloadDelta: number;
};

export type DashboardMetrics = {
  burnoutRiskScore: number;
  blockerSeverityScore: number;
  reviewLoadConcentration: number;
  crossTeamDependencyCount: number;
};

export type TeamOption = {
  id: string;
  name: string;
  projectName: string;
};

export type SprintOption = {
  id: string;
  name: string;
  dates: string;
};

export type DashboardPayload = {
  selectedTeamId: string;
  selectedSprintId: string;
  team: TeamOption;
  sprint: SprintData;
  availableTeams: TeamOption[];
  availableSprints: SprintOption[];
  sprintMap: Record<string, SprintOption[]>;
  insights: SprintInsights;
  metrics: DashboardMetrics;
  recommendations: Recommendation[];
  alerts: AlertItem[];
  trend: TrendComparison;
};

export type DashboardApiResponse = DashboardPayload & {
  meta: {
    generatedAt: string;
    sprintHealthScore: number;
    scenarioLabel: string;
  };
};