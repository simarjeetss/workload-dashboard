# Jira Workload Heatmap & Dependency Flow

A frontend-first Next.js MVP for visual workload intelligence. The current version uses realistic mock sprint data to help managers quickly spot overload risk, dependency bottlenecks, and blocked flow.

## What is in the MVP

- Distinctive dark dashboard UI
- Team workload heatmap
- Dependency flow graph
- Key insight cards for overload and blockers
- Frontend-heavy architecture designed for fast hackathon demos
- Real API routes powering dashboard state
- Multiple backend demo scenarios across teams/sprints
- Backend-generated recommendations, alerts, and trend signals

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run build
```

## Project structure

- `src/app/page.tsx` — dashboard page composition
- `src/app/api/` — backend API routes
- `src/components/` — visual dashboard primitives
- `src/lib/mock-data.ts` — synthetic sprint dataset + insight helpers
- `src/lib/dashboard-service.ts` — backend service layer
- `src/lib/api-client.ts` — client-side API access
- `PLAN.md` — execution roadmap

## Next steps

- Add CSV or Jira adapter behind the service layer
- Expand scenario switching with URL-shareable demo presets
- Introduce CSV/Jira import after UI is stable
- Deploy to Vercel for public sharing
