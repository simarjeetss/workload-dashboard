import { NextResponse } from "next/server";

import { getAllSprintsForTeam, getSprintMapByTeam, listTeams } from "@/lib/dashboard-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const teamId = searchParams.get("teamId") ?? undefined;

  return NextResponse.json({
    teams: listTeams(),
    sprints: getAllSprintsForTeam(teamId),
    sprintMap: getSprintMapByTeam(),
  });
}