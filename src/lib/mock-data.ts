import type { DayKey, Dependency, SprintData, SprintInsights, TeamData, Ticket, WorkloadEntry } from "@/lib/types";

export const dayLabels: DayKey[] = ["Mon 12", "Tue 13", "Wed 14", "Thu 15", "Fri 16"];

export const dashboardData: { teams: TeamData[] } = {
	teams: [
		{
			id: "frontend-team",
			name: "Frontend Team",
			projectName: "Project Alpha",
			sprints: [
				// ── Sprint 11 — healthy baseline, light load, no major blockers ───────────
				{
					id: "sprint-11",
					name: "Sprint 11",
					dates: "29 Jan – 2 Feb",
					velocity: 91,
					scenarioId: "healthy-baseline",
					scenarioLabel: "Healthy Baseline",
					members: [
						{ id: "sarah", name: "Sarah Chen",  initials: "SC", role: "Lead Engineer",      avatarHue: "from-rose-300 to-orange-300"   },
						{ id: "mike",  name: "Mike Ross",   initials: "MR", role: "Frontend Engineer",  avatarHue: "from-sky-300 to-cyan-300"      },
						{ id: "aisha", name: "Aisha Khan",  initials: "AK", role: "UI Engineer",        avatarHue: "from-amber-200 to-yellow-300"  },
						{ id: "ben",   name: "Ben Carter",  initials: "BC", role: "Platform Engineer",  avatarHue: "from-emerald-300 to-teal-300"  },
						{ id: "maya",  name: "Maya Patel",  initials: "MP", role: "QA / Release",       avatarHue: "from-violet-300 to-fuchsia-300"},
					],
					workload: [
						{ memberId: "sarah", values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 4, "Thu 15": 3, "Fri 16": 2 } },
						{ memberId: "mike",  values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 3, "Thu 15": 4, "Fri 16": 3 } },
						{ memberId: "aisha", values: { "Mon 12": 1, "Tue 13": 2, "Wed 14": 3, "Thu 15": 3, "Fri 16": 2 } },
						{ memberId: "ben",   values: { "Mon 12": 2, "Tue 13": 2, "Wed 14": 3, "Thu 15": 3, "Fri 16": 2 } },
						{ memberId: "maya",  values: { "Mon 12": 1, "Tue 13": 1, "Wed 14": 2, "Thu 15": 2, "Fri 16": 2 } },
					],
					dependencies: [
						{ id: "d0a", from: "sarah", to: "mike",  type: "blocking", label: "ALPHA-168 review"    },
						{ id: "d0b", from: "ben",   to: "aisha", type: "waiting",  label: "Token sync"          },
						{ id: "d0c", from: "mike",  to: "maya",  type: "waiting",  label: "QA handoff"          },
					],
					tickets: [
						{ id: "ALPHA-168", title: "Cart persistence fix",           assigneeId: "sarah", status: "Done",        storyPoints: 5, priority: "High",   cycleTimeDays: 3, ticketType: "Bug",   reviewerId: "mike"  },
						{ id: "ALPHA-171", title: "Product grid skeleton loader",    assigneeId: "mike",  status: "Done",        storyPoints: 3, priority: "Medium", cycleTimeDays: 2, ticketType: "Story", reviewerId: "maya"  },
						{ id: "ALPHA-173", title: "Dark mode toggle",               assigneeId: "aisha", status: "Done",        storyPoints: 3, priority: "Low",    cycleTimeDays: 2, ticketType: "Story"                     },
						{ id: "ALPHA-174", title: "CI environment variables audit",  assigneeId: "ben",   status: "Done",        storyPoints: 2, priority: "Medium", cycleTimeDays: 1, ticketType: "Task"                      },
						{ id: "ALPHA-176", title: "Regression coverage run",         assigneeId: "maya",  status: "Done",        storyPoints: 1, priority: "Low",    cycleTimeDays: 1, ticketType: "Task"                      },
						{ id: "ALPHA-177", title: "Checkout flow A/B test wiring",   assigneeId: "sarah", status: "In Progress", storyPoints: 5, priority: "High",   cycleTimeDays: 4, ticketType: "Story", reviewerId: "mike"  },
						{ id: "ALPHA-178", title: "Responsive nav breakpoints",      assigneeId: "aisha", status: "Review",      storyPoints: 3, priority: "Medium", cycleTimeDays: 3, ticketType: "Story", reviewerId: "sarah" },
					],
				},
				// ── Sprint 12 — silent overload, one member carrying review queue ────────
				{
					id: "sprint-12",
					name: "Sprint 12",
					dates: "5 Feb – 9 Feb",
					velocity: 82,
					scenarioId: "silent-overload",
					scenarioLabel: "Silent Overload",
					members: [
						{ id: "sarah", name: "Sarah Chen",  initials: "SC", role: "Lead Engineer",      avatarHue: "from-rose-300 to-orange-300"   },
						{ id: "mike",  name: "Mike Ross",   initials: "MR", role: "Frontend Engineer",  avatarHue: "from-sky-300 to-cyan-300"      },
						{ id: "aisha", name: "Aisha Khan",  initials: "AK", role: "UI Engineer",        avatarHue: "from-amber-200 to-yellow-300"  },
						{ id: "ben",   name: "Ben Carter",  initials: "BC", role: "Platform Engineer",  avatarHue: "from-emerald-300 to-teal-300"  },
						{ id: "maya",  name: "Maya Patel",  initials: "MP", role: "QA / Release",       avatarHue: "from-violet-300 to-fuchsia-300"},
					],
					workload: [
						{ memberId: "sarah", values: { "Mon 12": 3, "Tue 13": 5, "Wed 14": 7, "Thu 15": 7, "Fri 16": 6 } },
						{ memberId: "mike",  values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 5, "Thu 15": 6, "Fri 16": 7 } },
						{ memberId: "aisha", values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 4, "Thu 15": 5, "Fri 16": 4 } },
						{ memberId: "ben",   values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 4, "Thu 15": 6, "Fri 16": 3 } },
						{ memberId: "maya",  values: { "Mon 12": 1, "Tue 13": 2, "Wed 14": 2, "Thu 15": 3, "Fri 16": 3 } },
					],
					dependencies: [
						{ id: "d1", from: "sarah", to: "mike",  type: "blocking", label: "ALPHA-190 review"   },
						{ id: "d2", from: "sarah", to: "aisha", type: "blocking", label: "ALPHA-201 sign-off" },
						{ id: "d3", from: "sarah", to: "ben",   type: "blocking", label: "API schema lock"    },
						{ id: "d4", from: "sarah", to: "maya",  type: "blocking", label: "Regression gate"    },
						{ id: "d5", from: "ben",   to: "aisha", type: "waiting",  label: "Env token sync"     },
						{ id: "d6", from: "mike",  to: "maya",  type: "waiting",  label: "QA handoff"         },
						{ id: "d7", from: "aisha", to: "mike",  type: "waiting",  label: "Asset bundle"       },
					],
					tickets: [
						{ id: "ALPHA-184", title: "Hero module refactor",              assigneeId: "sarah", status: "In Progress", storyPoints: 8, priority: "Critical", cycleTimeDays: 5, ticketType: "Story", reviewerId: "mike"  },
						{ id: "ALPHA-186", title: "Lazy-load image pipeline",          assigneeId: "sarah", status: "In Progress", storyPoints: 5, priority: "High",     cycleTimeDays: 3, ticketType: "Task",  reviewerId: "mike"  },
						{ id: "ALPHA-190", title: "Checkout validation edge cases",    assigneeId: "mike",  status: "Blocked",     storyPoints: 5, priority: "High",     blockedDays: 2,   ticketType: "Bug",   reviewerId: "sarah" },
						{ id: "ALPHA-193", title: "Product filter refactor",           assigneeId: "mike",  status: "In Progress", storyPoints: 3, priority: "Medium",   cycleTimeDays: 3, ticketType: "Story"                     },
						{ id: "ALPHA-201", title: "Launch banner animations",          assigneeId: "aisha", status: "Review",      storyPoints: 3, priority: "Medium",   cycleTimeDays: 4, ticketType: "Story", reviewerId: "sarah" },
						{ id: "ALPHA-204", title: "Design token audit",                assigneeId: "aisha", status: "In Progress", storyPoints: 2, priority: "Low",      cycleTimeDays: 2, ticketType: "Task"                      },
						{ id: "ALPHA-175", title: "Preview environment token sync",    assigneeId: "ben",   status: "In Progress", storyPoints: 5, priority: "Medium",   cycleTimeDays: 4, ticketType: "Task"                      },
						{ id: "ALPHA-207", title: "Webpack bundle size analysis",      assigneeId: "ben",   status: "Done",        storyPoints: 2, priority: "Low",      cycleTimeDays: 1, ticketType: "Task"                      },
						{ id: "ALPHA-209", title: "Release verification suite",        assigneeId: "maya",  status: "Done",        storyPoints: 2, priority: "Low",      cycleTimeDays: 1, ticketType: "Task"                      },
						{ id: "ALPHA-211", title: "E2E smoke test fixes",              assigneeId: "maya",  status: "In Progress", storyPoints: 3, priority: "Medium",   cycleTimeDays: 3, ticketType: "Bug"                       },
					],
				},
				// ── Sprint 13 — review bottleneck, sarah owns all reviews ───────────────
				{
					id: "sprint-13",
					name: "Sprint 13",
					dates: "12 Feb – 16 Feb",
					velocity: 74,
					scenarioId: "review-bottleneck",
					scenarioLabel: "Reviewer Bottleneck",
					members: [
						{ id: "sarah", name: "Sarah Chen",  initials: "SC", role: "Lead Engineer",      avatarHue: "from-rose-300 to-orange-300"   },
						{ id: "mike",  name: "Mike Ross",   initials: "MR", role: "Frontend Engineer",  avatarHue: "from-sky-300 to-cyan-300"      },
						{ id: "aisha", name: "Aisha Khan",  initials: "AK", role: "UI Engineer",        avatarHue: "from-amber-200 to-yellow-300"  },
						{ id: "ben",   name: "Ben Carter",  initials: "BC", role: "Platform Engineer",  avatarHue: "from-emerald-300 to-teal-300"  },
						{ id: "maya",  name: "Maya Patel",  initials: "MP", role: "QA / Release",       avatarHue: "from-violet-300 to-fuchsia-300"},
					],
					workload: [
						{ memberId: "sarah", values: { "Mon 12": 5, "Tue 13": 6, "Wed 14": 7, "Thu 15": 7, "Fri 16": 6 } },
						{ memberId: "mike",  values: { "Mon 12": 3, "Tue 13": 4, "Wed 14": 5, "Thu 15": 5, "Fri 16": 6 } },
						{ memberId: "aisha", values: { "Mon 12": 2, "Tue 13": 4, "Wed 14": 5, "Thu 15": 5, "Fri 16": 4 } },
						{ memberId: "ben",   values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 5, "Thu 15": 6, "Fri 16": 5 } },
						{ memberId: "maya",  values: { "Mon 12": 1, "Tue 13": 2, "Wed 14": 3, "Thu 15": 3, "Fri 16": 4 } },
					],
					dependencies: [
						{ id: "d8",  from: "sarah", to: "mike",  type: "blocking", label: "ALPHA-224 review"    },
						{ id: "d9",  from: "sarah", to: "aisha", type: "blocking", label: "ALPHA-227 review"    },
						{ id: "d10", from: "sarah", to: "ben",   type: "blocking", label: "Schema decision"     },
						{ id: "d11", from: "ben",   to: "maya",  type: "waiting",  label: "Infra patch"         },
						{ id: "d12", from: "aisha", to: "maya",  type: "waiting",  label: "Animation QA"        },
						{ id: "d13", from: "mike",  to: "aisha", type: "waiting",  label: "Component handoff"   },
					],
					tickets: [
						{ id: "ALPHA-221", title: "Shared nav re-architecture",        assigneeId: "sarah", status: "In Progress", storyPoints: 8, priority: "Critical", cycleTimeDays: 5, ticketType: "Story"                      },
						{ id: "ALPHA-222", title: "Auth token refresh loop fix",       assigneeId: "sarah", status: "In Progress", storyPoints: 5, priority: "High",     cycleTimeDays: 3, ticketType: "Bug",   reviewerId: "mike"   },
						{ id: "ALPHA-224", title: "Review queue backlog clearance",    assigneeId: "mike",  status: "Blocked",     storyPoints: 5, priority: "High",     blockedDays: 3,   ticketType: "Bug",   reviewerId: "sarah"  },
						{ id: "ALPHA-226", title: "Accordion keyboard accessibility",  assigneeId: "mike",  status: "Review",      storyPoints: 3, priority: "Medium",   cycleTimeDays: 2, ticketType: "Story", reviewerId: "sarah"  },
						{ id: "ALPHA-227", title: "Interactive theme polish",          assigneeId: "aisha", status: "Review",      storyPoints: 3, priority: "Medium",   cycleTimeDays: 4, ticketType: "Story", reviewerId: "sarah"  },
						{ id: "ALPHA-228", title: "Icon library migration",            assigneeId: "aisha", status: "In Progress", storyPoints: 3, priority: "Low",      cycleTimeDays: 2, ticketType: "Task"                       },
						{ id: "ALPHA-229", title: "CDN cache invalidation rules",      assigneeId: "ben",   status: "In Progress", storyPoints: 5, priority: "Medium",   cycleTimeDays: 4, ticketType: "Task"                       },
						{ id: "ALPHA-231", title: "Grafana alert threshold tuning",    assigneeId: "ben",   status: "Done",        storyPoints: 2, priority: "Low",      cycleTimeDays: 1, ticketType: "Task"                       },
						{ id: "ALPHA-232", title: "Release candidate verification",    assigneeId: "maya",  status: "Blocked",     storyPoints: 2, priority: "High",     blockedDays: 2,   ticketType: "Task",  reviewerId: "sarah"  },
						{ id: "ALPHA-233", title: "Flaky test quarantine",             assigneeId: "maya",  status: "In Progress", storyPoints: 2, priority: "Medium",   cycleTimeDays: 2, ticketType: "Bug"                        },
					],
				},
			],
		},
		{
			id: "platform-team",
			name: "Platform Team",
			projectName: "Project Atlas",
			sprints: [
				// ── Atlas Sprint 4 — steady ramp-up, no major incidents ──────────────────
				{
					id: "atlas-sprint-4",
					name: "Sprint 4",
					dates: "29 Jan – 2 Feb",
					velocity: 79,
					scenarioId: "steady-ramp",
					scenarioLabel: "Steady Ramp-Up",
					members: [
						{ id: "nina", name: "Nina George",  initials: "NG", role: "Platform Lead",      avatarHue: "from-pink-300 to-rose-300"     },
						{ id: "omar", name: "Omar Sheikh",  initials: "OS", role: "DevOps Engineer",    avatarHue: "from-cyan-300 to-sky-300"      },
						{ id: "liam", name: "Liam Foster",  initials: "LF", role: "SRE",               avatarHue: "from-lime-200 to-emerald-300"  },
						{ id: "zoe",  name: "Zoe Martin",   initials: "ZM", role: "Security Engineer",  avatarHue: "from-violet-300 to-fuchsia-300"},
						{ id: "ira",  name: "Ira Bose",     initials: "IB", role: "Release Manager",    avatarHue: "from-amber-200 to-orange-300"  },
					],
					workload: [
						{ memberId: "nina", values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 4, "Thu 15": 4, "Fri 16": 3 } },
						{ memberId: "omar", values: { "Mon 12": 3, "Tue 13": 4, "Wed 14": 5, "Thu 15": 4, "Fri 16": 3 } },
						{ memberId: "liam", values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 3, "Thu 15": 4, "Fri 16": 3 } },
						{ memberId: "zoe",  values: { "Mon 12": 1, "Tue 13": 2, "Wed 14": 3, "Thu 15": 3, "Fri 16": 2 } },
						{ memberId: "ira",  values: { "Mon 12": 1, "Tue 13": 2, "Wed 14": 2, "Thu 15": 3, "Fri 16": 2 } },
					],
					dependencies: [
						{ id: "s4a", from: "omar", to: "liam", type: "blocking", label: "ATLAS-38 deploy gate" },
						{ id: "s4b", from: "nina", to: "zoe",  type: "blocking", label: "Policy baseline"      },
						{ id: "s4c", from: "liam", to: "ira",  type: "waiting",  label: "On-call handover"     },
					],
					tickets: [
						{ id: "ATLAS-38", title: "Kubernetes node-pool upgrade",        assigneeId: "omar", status: "Done",        storyPoints: 8, priority: "High",   cycleTimeDays: 4, ticketType: "Task"                     },
						{ id: "ATLAS-39", title: "Terraform state migration",           assigneeId: "omar", status: "Done",        storyPoints: 5, priority: "Medium", cycleTimeDays: 3, ticketType: "Task"                     },
						{ id: "ATLAS-40", title: "SLO burn-rate alerts v2",            assigneeId: "liam", status: "In Progress", storyPoints: 5, priority: "Medium", cycleTimeDays: 3, ticketType: "Story"                    },
						{ id: "ATLAS-41", title: "PagerDuty runbook update",           assigneeId: "liam", status: "Done",        storyPoints: 2, priority: "Low",    cycleTimeDays: 1, ticketType: "Task"                     },
						{ id: "ATLAS-42", title: "RBAC policy baseline audit",         assigneeId: "zoe",  status: "Review",      storyPoints: 5, priority: "High",   cycleTimeDays: 4, ticketType: "Task",  reviewerId: "nina" },
						{ id: "ATLAS-43", title: "Secrets rotation automation",        assigneeId: "zoe",  status: "In Progress", storyPoints: 3, priority: "Medium", cycleTimeDays: 2, ticketType: "Story"                    },
						{ id: "ATLAS-44", title: "Release train v4.1 coordination",    assigneeId: "ira",  status: "Done",        storyPoints: 2, priority: "Low",    cycleTimeDays: 1, ticketType: "Task"                     },
						{ id: "ATLAS-45", title: "Platform team onboarding docs",      assigneeId: "nina", status: "Done",        storyPoints: 2, priority: "Low",    cycleTimeDays: 1, ticketType: "Task"                     },
					],
				},
				// ── Atlas Sprint 5 — cross-team dependency stall, omar overloaded ───────
				{
					id: "atlas-sprint-5",
					name: "Sprint 5",
					dates: "5 Feb – 9 Feb",
					velocity: 88,
					scenarioId: "cross-team-blockers",
					scenarioLabel: "Cross-Team Dependency Stall",
					members: [
						{ id: "nina", name: "Nina George",  initials: "NG", role: "Platform Lead",      avatarHue: "from-pink-300 to-rose-300"     },
						{ id: "omar", name: "Omar Sheikh",  initials: "OS", role: "DevOps Engineer",    avatarHue: "from-cyan-300 to-sky-300"      },
						{ id: "liam", name: "Liam Foster",  initials: "LF", role: "SRE",               avatarHue: "from-lime-200 to-emerald-300"  },
						{ id: "zoe",  name: "Zoe Martin",   initials: "ZM", role: "Security Engineer",  avatarHue: "from-violet-300 to-fuchsia-300"},
						{ id: "ira",  name: "Ira Bose",     initials: "IB", role: "Release Manager",    avatarHue: "from-amber-200 to-orange-300"  },
					],
					workload: [
						{ memberId: "nina", values: { "Mon 12": 3, "Tue 13": 5, "Wed 14": 6, "Thu 15": 5, "Fri 16": 4 } },
						{ memberId: "omar", values: { "Mon 12": 5, "Tue 13": 6, "Wed 14": 7, "Thu 15": 7, "Fri 16": 5 } },
						{ memberId: "liam", values: { "Mon 12": 3, "Tue 13": 4, "Wed 14": 5, "Thu 15": 4, "Fri 16": 3 } },
						{ memberId: "zoe",  values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 4, "Thu 15": 4, "Fri 16": 3 } },
						{ memberId: "ira",  values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 4, "Thu 15": 5, "Fri 16": 3 } },
					],
					dependencies: [
						{ id: "p1", from: "omar", to: "liam", type: "blocking", label: "ATLAS-49 cluster gate"  },
						{ id: "p2", from: "omar", to: "ira",  type: "blocking", label: "ATLAS-55 release train" },
						{ id: "p3", from: "zoe",  to: "omar", type: "waiting",  label: "Security patch review"  },
						{ id: "p4", from: "nina", to: "zoe",  type: "blocking", label: "Policy sign-off"        },
						{ id: "p5", from: "liam", to: "ira",  type: "waiting",  label: "Incident verification"  },
					],
					tickets: [
						{ id: "ATLAS-49", title: "Blue/green cluster rollout",          assigneeId: "omar", status: "In Progress", storyPoints: 8, priority: "Critical", cycleTimeDays: 5, ticketType: "Story"                     },
						{ id: "ATLAS-51", title: "WAF baseline hardening",              assigneeId: "zoe",  status: "Review",      storyPoints: 5, priority: "High",     cycleTimeDays: 4, ticketType: "Task",  reviewerId: "nina"  },
						{ id: "ATLAS-53", title: "Datadog APM trace sampling rules",   assigneeId: "omar", status: "In Progress", storyPoints: 5, priority: "High",     cycleTimeDays: 3, ticketType: "Task"                      },
						{ id: "ATLAS-55", title: "Release train v4.2 gate",            assigneeId: "ira",  status: "Blocked",     storyPoints: 3, priority: "High",     blockedDays: 2,   ticketType: "Task",  reviewerId: "omar"  },
						{ id: "ATLAS-57", title: "Incident replay automation",         assigneeId: "liam", status: "In Progress", storyPoints: 3, priority: "Medium",   cycleTimeDays: 3, ticketType: "Task"                      },
						{ id: "ATLAS-59", title: "On-call schedule generator",         assigneeId: "liam", status: "Done",        storyPoints: 2, priority: "Low",      cycleTimeDays: 1, ticketType: "Task"                      },
						{ id: "ATLAS-46", title: "Platform policy gate",               assigneeId: "nina", status: "Blocked",     storyPoints: 5, priority: "High",     blockedDays: 2,   ticketType: "Bug"                       },
						{ id: "ATLAS-61", title: "Release train coordination",         assigneeId: "ira",  status: "Done",        storyPoints: 2, priority: "Low",      cycleTimeDays: 1, ticketType: "Task"                      },
					],
				},
				// ── Atlas Sprint 6 — post-incident recovery, velocity dip ────────────────
				{
					id: "atlas-sprint-6",
					name: "Sprint 6",
					dates: "12 Feb – 16 Feb",
					velocity: 65,
					scenarioId: "incident-recovery",
					scenarioLabel: "Post-Incident Recovery",
					members: [
						{ id: "nina", name: "Nina George",  initials: "NG", role: "Platform Lead",      avatarHue: "from-pink-300 to-rose-300"     },
						{ id: "omar", name: "Omar Sheikh",  initials: "OS", role: "DevOps Engineer",    avatarHue: "from-cyan-300 to-sky-300"      },
						{ id: "liam", name: "Liam Foster",  initials: "LF", role: "SRE",               avatarHue: "from-lime-200 to-emerald-300"  },
						{ id: "zoe",  name: "Zoe Martin",   initials: "ZM", role: "Security Engineer",  avatarHue: "from-violet-300 to-fuchsia-300"},
						{ id: "ira",  name: "Ira Bose",     initials: "IB", role: "Release Manager",    avatarHue: "from-amber-200 to-orange-300"  },
					],
					workload: [
						{ memberId: "nina", values: { "Mon 12": 4, "Tue 13": 5, "Wed 14": 5, "Thu 15": 4, "Fri 16": 3 } },
						{ memberId: "omar", values: { "Mon 12": 6, "Tue 13": 7, "Wed 14": 6, "Thu 15": 5, "Fri 16": 4 } },
						{ memberId: "liam", values: { "Mon 12": 5, "Tue 13": 6, "Wed 14": 5, "Thu 15": 4, "Fri 16": 3 } },
						{ memberId: "zoe",  values: { "Mon 12": 2, "Tue 13": 3, "Wed 14": 3, "Thu 15": 3, "Fri 16": 2 } },
						{ memberId: "ira",  values: { "Mon 12": 2, "Tue 13": 2, "Wed 14": 3, "Thu 15": 3, "Fri 16": 2 } },
					],
					dependencies: [
						{ id: "s6a", from: "liam", to: "omar", type: "blocking", label: "ATLAS-68 post-mortem"  },
						{ id: "s6b", from: "omar", to: "nina", type: "blocking", label: "Rollback sign-off"     },
						{ id: "s6c", from: "nina", to: "ira",  type: "blocking", label: "Release freeze gate"   },
						{ id: "s6d", from: "zoe",  to: "liam", type: "waiting",  label: "CVE patching"          },
						{ id: "s6e", from: "omar", to: "zoe",  type: "waiting",  label: "Firewall rule review"  },
					],
					tickets: [
						{ id: "ATLAS-66", title: "P0 memory leak root cause analysis",  assigneeId: "liam", status: "In Progress", storyPoints: 8, priority: "Critical", cycleTimeDays: 4, ticketType: "Bug"                       },
						{ id: "ATLAS-67", title: "Cluster rollback procedure docs",      assigneeId: "omar", status: "In Progress", storyPoints: 5, priority: "Critical", cycleTimeDays: 3, ticketType: "Task"                      },
						{ id: "ATLAS-68", title: "Post-mortem action items",             assigneeId: "liam", status: "Blocked",     storyPoints: 3, priority: "High",     blockedDays: 3,   ticketType: "Task",  reviewerId: "nina"  },
						{ id: "ATLAS-69", title: "CVE-2026-0471 patch deployment",      assigneeId: "zoe",  status: "In Progress", storyPoints: 5, priority: "Critical", cycleTimeDays: 3, ticketType: "Bug"                       },
						{ id: "ATLAS-70", title: "Release freeze comms to stakeholders", assigneeId: "nina", status: "Blocked",     storyPoints: 2, priority: "High",     blockedDays: 1,   ticketType: "Task",  reviewerId: "omar"  },
						{ id: "ATLAS-71", title: "Alert noise reduction",               assigneeId: "omar", status: "In Progress", storyPoints: 3, priority: "Medium",   cycleTimeDays: 2, ticketType: "Task"                      },
						{ id: "ATLAS-72", title: "Release train gate reschedule",        assigneeId: "ira",  status: "Blocked",     storyPoints: 2, priority: "High",     blockedDays: 2,   ticketType: "Task",  reviewerId: "nina"  },
					],
				},
			],
		},
	],
};

export function getLoadTone(value: number) {
	if (value <= 2) return "low";
	if (value <= 4) return "medium";
	if (value <= 6) return "high";
	return "critical";
}

export function getSprintInsights(sprint: SprintData): SprintInsights {
	const memberLoad = sprint.workload.map((entry: WorkloadEntry) => {
		const member = sprint.members.find((item: SprintData["members"][number]) => item.id === entry.memberId)!;
		const total = dayLabels.reduce((sum, day) => sum + entry.values[day], 0);
		const average = Number((total / dayLabels.length).toFixed(1));
		const peak = Math.max(...dayLabels.map((day) => entry.values[day]));
		return { member, total, average, peak };
	});

	const overloadMembers = memberLoad.filter((entry: SprintInsights["overloadMembers"][number]) => entry.average >= 4);

	const blockerCounts = sprint.dependencies
		.filter((dependency: Dependency) => dependency.type === "blocking")
		.reduce<Record<string, number>>((accumulator: Record<string, number>, dependency: Dependency) => {
			accumulator[dependency.from] = (accumulator[dependency.from] ?? 0) + 1;
			return accumulator;
		}, {});

	const bottleneckId = (Object.entries(blockerCounts) as Array<[string, number]>).sort((a, b) => b[1] - a[1])[0]?.[0];
	const bottleneck = sprint.members.find((member: SprintData["members"][number]) => member.id === bottleneckId);
	const blockedCount = sprint.tickets.filter((ticket: Ticket) => ticket.status === "Blocked").length;

	return {
		overloadMembers,
		bottleneck,
		blockerCount: blockerCounts[bottleneckId ?? ""] ?? 0,
		blockedCount,
		inProgressCount: sprint.tickets.filter((ticket: Ticket) => ticket.status === "In Progress").length,
	};
}
