import { NextResponse } from "next/server";

import { getDashboardPayload, getSprintHealthScore } from "@/lib/dashboard-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const teamId = searchParams.get("teamId") ?? undefined;
  const sprintId = searchParams.get("sprintId") ?? undefined;

  const payload = getDashboardPayload({ teamId, sprintId });

  return NextResponse.json({
    ...payload,
    meta: {
      generatedAt: new Date().toISOString(),
      sprintHealthScore: getSprintHealthScore(payload.sprint),
      scenarioLabel: payload.sprint.scenarioLabel ?? payload.sprint.name,
    },
  });
}