import { DashboardClient } from "@/components/dashboard-client";
import { SideNav } from "@/components/side-nav";
import { getDashboardPayload, getSprintHealthScore } from "@/lib/dashboard-service";
import type { DashboardApiResponse } from "@/lib/types";

type HomeProps = {
  searchParams?: Promise<{
    teamId?: string;
    sprintId?: string;
  }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = (await searchParams) ?? {};
  const payload = getDashboardPayload({ teamId: params.teamId, sprintId: params.sprintId });
  const initialData: DashboardApiResponse = {
    ...payload,
    meta: {
      generatedAt: new Date().toISOString(),
      sprintHealthScore: getSprintHealthScore(payload.sprint),
      scenarioLabel: payload.sprint.scenarioLabel ?? payload.sprint.name,
    },
  };

  return (
    <main className="min-h-screen px-4 py-4 text-white md:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1500px] gap-4 lg:gap-6">
        <SideNav />

        <section className="flex-1 space-y-4 md:space-y-5">
          <DashboardClient initialData={initialData} />
        </section>
      </div>
    </main>
  );
}
