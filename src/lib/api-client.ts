import type { DashboardApiResponse } from "@/lib/types";

function buildDashboardUrl(teamId?: string, sprintId?: string) {
  const params = new URLSearchParams();

  if (teamId) params.set("teamId", teamId);
  if (sprintId) params.set("sprintId", sprintId);

  const query = params.toString();
  return `/api/dashboard${query ? `?${query}` : ""}`;
}

export async function fetchDashboardData(teamId?: string, sprintId?: string): Promise<DashboardApiResponse> {
  const response = await fetch(buildDashboardUrl(teamId, sprintId), {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Dashboard request failed with status ${response.status}`);
  }

  return response.json();
}