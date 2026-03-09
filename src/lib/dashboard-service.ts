import { dashboardData, dayLabels, getSprintInsights } from "@/lib/mock-data";
import type {
  AlertItem,
  DayKey,
  DashboardMetrics,
  DashboardPayload,
  Recommendation,
  SprintData,
  TeamData,
  TrendComparison,
  SprintOption,
  TeamOption,
} from "@/lib/types";

function mapTeamOption(team: TeamData): TeamOption {
  return {
    id: team.id,
    name: team.name,
    projectName: team.projectName,
  };
}

function mapSprintOption(sprint: SprintData): SprintOption {
  return {
    id: sprint.id,
    name: sprint.name,
    dates: sprint.dates,
  };
}

export function listTeams() {
  return dashboardData.teams.map(mapTeamOption);
}

export function getTeamById(teamId?: string) {
  return dashboardData.teams.find((team) => team.id === teamId) ?? dashboardData.teams[0];
}

export function getSprintById(team: TeamData, sprintId?: string) {
  return team.sprints.find((sprint) => sprint.id === sprintId) ?? team.sprints[0];
}

export function getDashboardPayload(params?: {
  teamId?: string;
  sprintId?: string;
}): DashboardPayload {
  const team = getTeamById(params?.teamId);
  const sprint = getSprintById(team, params?.sprintId);
  const metrics = getDashboardMetrics(sprint);
  const recommendations = getRecommendations(team, sprint);
  const alerts = getAlerts(sprint);
  const trend = getTrendComparison(team, sprint);

  return {
    selectedTeamId: team.id,
    selectedSprintId: sprint.id,
    team: mapTeamOption(team),
    sprint,
    availableTeams: listTeams(),
    availableSprints: team.sprints.map(mapSprintOption),
    sprintMap: getSprintMapByTeam(),
    insights: getSprintInsights(sprint),
    metrics,
    recommendations,
    alerts,
    trend,
  };
}

export function getAllSprintsForTeam(teamId?: string) {
  return getTeamById(teamId).sprints.map(mapSprintOption);
}

export function getSprintMapByTeam() {
  return dashboardData.teams.reduce<Record<string, SprintOption[]>>((accumulator, team) => {
    accumulator[team.id] = team.sprints.map(mapSprintOption);
    return accumulator;
  }, {});
}

export function getSprintHealthScore(sprint: SprintData) {
  const insights = getSprintInsights(sprint);
  const overloadPenalty = insights.overloadMembers.length * 9;
  const blockedPenalty = insights.blockedCount * 12;
  const bottleneckPenalty = insights.blockerCount * 4;
  const rawScore = sprint.velocity - overloadPenalty - blockedPenalty - bottleneckPenalty;

  return Math.max(18, Math.min(96, rawScore));
}

export function getDashboardMetrics(sprint: SprintData): DashboardMetrics {
  const insights = getSprintInsights(sprint);
  const reviewerCounts = sprint.tickets.reduce<Record<string, number>>((accumulator, ticket) => {
    if (ticket.reviewerId) {
      accumulator[ticket.reviewerId] = (accumulator[ticket.reviewerId] ?? 0) + 1;
    }
    return accumulator;
  }, {});

  const reviewLoadConcentration = Math.max(0, ...Object.values(reviewerCounts));
  const burnoutRiskScore = Math.min(100, insights.overloadMembers.length * 22 + insights.blockedCount * 12 + insights.blockerCount * 8);
  const blockerSeverityScore = Math.min(100, insights.blockerCount * 20 + insights.blockedCount * 14);

  return {
    burnoutRiskScore,
    blockerSeverityScore,
    reviewLoadConcentration,
    crossTeamDependencyCount: sprint.dependencies.filter((dependency) => dependency.label.toLowerCase().includes("api") || dependency.label.toLowerCase().includes("policy") || dependency.label.toLowerCase().includes("infra")).length,
  };
}

export function getRecommendations(team: TeamData, sprint: SprintData): Recommendation[] {
  const insights = getSprintInsights(sprint);
  const recommendations: Recommendation[] = [];

  if (insights.overloadMembers[0]) {
    recommendations.push({
      id: "rebalance-load",
      title: "Rebalance top assignee load",
      action: `Shift 1-2 active items away from ${insights.overloadMembers[0].member.name} to reduce sustained overload.`,
      severity: "high",
      owner: insights.overloadMembers[0].member.name,
    });
  }

  if (insights.bottleneck) {
    recommendations.push({
      id: "add-backup-reviewer",
      title: "Add backup reviewer",
      action: `Create a secondary reviewer path around ${insights.bottleneck.name} to reduce dependency concentration.`,
      severity: "high",
      owner: insights.bottleneck.name,
    });
  }

  if (sprint.tickets.some((ticket) => ticket.status === "Blocked" && (ticket.blockedDays ?? 0) >= 2)) {
    recommendations.push({
      id: "escalate-blockers",
      title: "Escalate aging blockers",
      action: `Escalate blocked tickets older than 2 days in ${team.name} before sprint velocity slips further.`,
      severity: "medium",
    });
  }

  return recommendations;
}

export function getAlerts(sprint: SprintData): AlertItem[] {
  const insights = getSprintInsights(sprint);
  const alerts: AlertItem[] = [];

  if (insights.overloadMembers[0]) {
    alerts.push({
      id: "alert-overload",
      title: `${insights.overloadMembers[0].member.name} crossed overload threshold`,
      detail: `Average load is ${insights.overloadMembers[0].average} tickets/day this sprint.`,
      severity: "critical",
    });
  }

  const agingBlocked = sprint.tickets.find((ticket) => ticket.status === "Blocked" && (ticket.blockedDays ?? 0) >= 2);
  if (agingBlocked) {
    alerts.push({
      id: "alert-blocked-aging",
      title: `${agingBlocked.id} is aging in blocked state`,
      detail: `${agingBlocked.title} has been blocked for ${agingBlocked.blockedDays} days.`,
      severity: "warning",
    });
  }

  if (insights.bottleneck) {
    alerts.push({
      id: "alert-bottleneck",
      title: `Dependency concentration around ${insights.bottleneck.name}`,
      detail: `${insights.bottleneck.name} owns ${insights.blockerCount} active blocking links.`,
      severity: "info",
    });
  }

  return alerts;
}

export function getTrendComparison(team: TeamData, sprint: SprintData): TrendComparison {
  const sprintIndex = team.sprints.findIndex((candidate) => candidate.id === sprint.id);
  const previousSprint = sprintIndex > 0 ? team.sprints[sprintIndex - 1] : undefined;

  if (!previousSprint) {
    return {
      velocityDelta: 0,
      blockedDelta: 0,
      overloadDelta: 0,
    };
  }

  const currentInsights = getSprintInsights(sprint);
  const previousInsights = getSprintInsights(previousSprint);

  return {
    velocityDelta: sprint.velocity - previousSprint.velocity,
    blockedDelta: currentInsights.blockedCount - previousInsights.blockedCount,
    overloadDelta: currentInsights.overloadMembers.length - previousInsights.overloadMembers.length,
  };
}

export function getHeatmapSeries(teamId?: string, sprintId?: string) {
  const { sprint } = getDashboardPayload({ teamId, sprintId });

  return sprint.workload.map((entry) => ({
    memberId: entry.memberId,
    values: dayLabels.map((day: DayKey) => ({ day, value: entry.values[day] })),
  }));
}