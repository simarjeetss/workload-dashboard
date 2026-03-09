# Workload Intelligence Dashboard — Launch-First MVP Plan

## Objective
Ship a minimal, usable Next.js dashboard fast, get it live, then iterate in small phases.

## Product Goal (v1)
In under 30 seconds, a manager should be able to identify:
1. Who is overloaded
2. Where dependency risk exists
3. What to fix first

---

## Scope Strategy

### In Scope for MVP v1 (must ship)
- One-page dashboard (single route)
- Team and Sprint filters (basic dropdowns)
- Team workload heatmap (core visual)
- Simple dependency graph (nodes + edges)
- Top 3 risk insight cards (computed from mock data)
- Clean dark UI suitable for demo
- Public deployment URL

### Out of Scope for MVP v1 (defer)
- Jira OAuth / live Jira sync
- Multi-project administration
- Historical analytics and trends
- Advanced graph interactions/clustering
- Authentication and RBAC
- AI recommendations
- Full design polish and complex animations

---

## Technical Plan (lean)
- Framework: Next.js (App Router) + TypeScript + Tailwind CSS
- Data source: local mock JSON / TS object (single canonical dataset)
- State: local React state + props (no heavy global store)
- Components:
  - Heatmap component
  - Dependency graph component
  - Insight cards component
  - Filter bar component
- Deployment target: Vercel

---

## Suggested Minimal Data Contract

### Inputs
- `teamId`
- `sprintId`
- view mode (tickets/story points) — optional for v1 if time-constrained

### Dataset entities
- `members[]` (id, name, avatar)
- `days[]` (Mon..Fri)
- `workload[]` (memberId, day, ticketCount or storyPoints)
- `dependencies[]` (fromMemberId, toMemberId, type: blocking|waiting)
- `tickets[]` (id, assigneeId, status, blockedBy?) — minimal fields only

### Computed outputs
- overload members list
- bottleneck member (highest blocking out-degree)
- blocked tasks count

---

## 2-Day Execution Plan

### Day 1 — Build core
1. Initialize Next.js + TypeScript + Tailwind project shell
2. Add mock dataset for one team and one sprint
3. Build dashboard layout and filter bar
4. Implement workload heatmap
5. Implement simple dependency graph
6. Add insight card logic and render top 3 risks

### Day 2 — Stabilize and launch
1. Wire filters to all visual sections
2. Responsive cleanup (desktop-first, workable mobile)
3. Quick QA smoke pass (no crashes, sensible states)
4. Add concise README with run/deploy notes
5. Deploy to Vercel and verify public URL
6. Prepare 2-minute demo narration

---

## Go-Live Checklist (Release Gate)
Ship once all are true:
- App is publicly reachable via deployment URL
- Filters update visuals correctly
- Heatmap clearly highlights overload risk
- Dependency graph clearly reveals at least one bottleneck
- Insight cards show actionable, non-generic recommendations
- No blocking runtime errors in main demo path

---

## Demo Script (2 minutes)
1. “This is Sprint X for Team Y.”
2. “Heatmap shows sustained overload for these members.”
3. “Dependency graph shows one person blocking multiple downstream tasks.”
4. “Risk cards prioritize what to reassign/escalate first.”
5. “This gives managers immediate action visibility from Jira-like data.”

---

## Post-Launch Roadmap

### Phase 2
- CSV import support (Jira export)
- Better legends and tooltips

### Phase 3
- Jira API integration (read-only)
- Multi-sprint selector

### Phase 4
- Trend charts (sprint-over-sprint)
- Aging WIP and flow efficiency metrics

### Phase 5
- AI-assisted staffing and blocker mitigation suggestions
- Notification hooks (Slack/Teams)

---

## Risks and Mitigations
- Risk: Overbuilding before launch  
  Mitigation: Strictly enforce MVP scope and release gate

- Risk: Visual clutter in dependency graph  
  Mitigation: Keep node count low in v1 and simplify edge styling

- Risk: Demo data feels unrealistic  
  Mitigation: Prepare 2–3 realistic mock scenarios (silent overload, reviewer bottleneck, cross-team wait)

---

## Definition of Done (MVP)
- Core dashboard working end-to-end with mock data
- Hosted and shareable URL live
- Clear, actionable insights visible at a glance
- Demo-ready narrative validated in one uninterrupted 2-minute run
