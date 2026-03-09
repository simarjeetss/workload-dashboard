"use client";

import { useState } from "react";
import type { Dependency, SprintData } from "@/lib/types";

type DependencyGraphProps = {
	sprint: SprintData;
};

const VB_W = 400;
const VB_H = 380;
const CENTER_X = VB_W / 2;
const CENTER_Y = VB_H / 2;
const OUTER_R = 130;
const NODE_R = 22;

function getNodePositions(sprint: SprintData) {
	// Pick the member with the most outgoing "blocking" links as the center node
	const blockingCounts: Record<string, number> = {};
	for (const dep of sprint.dependencies) {
		if (dep.type === "blocking") {
			blockingCounts[dep.from] = (blockingCounts[dep.from] ?? 0) + 1;
		}
	}
	const primaryId =
		Object.entries(blockingCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
		sprint.members[0]?.id;

	const others = sprint.members.filter((m) => m.id !== primaryId);
	const positions: Record<string, { x: number; y: number; isPrimary: boolean }> = {};

	if (primaryId) {
		positions[primaryId] = { x: CENTER_X, y: CENTER_Y, isPrimary: true };
	}

	others.forEach((member, i) => {
		const angle = -Math.PI / 2 + (i * Math.PI * 2) / Math.max(others.length, 1);
		positions[member.id] = {
			x: CENTER_X + Math.cos(angle) * OUTER_R,
			y: CENTER_Y + Math.sin(angle) * OUTER_R,
			isPrimary: false,
		};
	});

	return positions;
}

/** Shorten a Bezier path to stop NODE_R px before the target node center */
function buildPath(
	fx: number, fy: number,
	tx: number, ty: number,
): string {
	const dx = tx - fx;
	const dy = ty - fy;
	const dist = Math.sqrt(dx * dx + dy * dy) || 1;
	// End point pulled back by NODE_R + arrowhead offset
	const margin = NODE_R + 10;
	const ex = tx - (dx / dist) * margin;
	const ey = ty - (dy / dist) * margin;
	// Control point: arc slightly above midpoint
	const mx = (fx + ex) / 2;
	const my = (fy + ey) / 2 - 38;
	return `M ${fx} ${fy} Q ${mx} ${my} ${ex} ${ey}`;
}

export function DependencyGraph({ sprint }: DependencyGraphProps) {
	const [hovered, setHovered] = useState<string | null>(null);
	const positions = getNodePositions(sprint);
	const visible = sprint.dependencies.filter(
		(d) => positions[d.from] && positions[d.to],
	);

	// Build a ticket-ID map for edge labels
	const ticketByAssignee: Record<string, string> = {};
	for (const t of sprint.tickets) {
		ticketByAssignee[t.assigneeId] = t.id;
	}

	// Count outgoing blocks per node for glow intensity
	const blockCount: Record<string, number> = {};
	for (const d of visible) {
		if (d.type === "blocking") blockCount[d.from] = (blockCount[d.from] ?? 0) + 1;
	}

	const hoveredDep = visible.find((d) => d.id === hovered);

	return (
		<section className="glass-panel ring-highlight flex flex-col overflow-hidden rounded-[28px] p-5 md:p-6">
			<div className="mb-4">
				<p className="eyebrow">Dependency flow</p>
				<h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
					Who is blocking whom right now
				</h2>
			</div>

			{/* Ticket summary chips */}
			<div className="mb-4 flex flex-wrap gap-2">
				{sprint.tickets
					.filter((t) => t.status === "Blocked")
					.map((t) => (
						<span
							key={t.id}
							className="rounded-full border border-rose-400/20 bg-rose-400/8 px-2.5 py-0.5 text-xs font-semibold text-rose-300"
						>
							{t.id} blocked · {t.blockedDays}d
						</span>
					))}
				{sprint.tickets
					.filter((t) => t.status === "Review")
					.map((t) => (
						<span
							key={t.id}
							className="rounded-full border border-sky-400/20 bg-sky-400/8 px-2.5 py-0.5 text-xs font-semibold text-sky-300"
						>
							{t.id} in review
						</span>
					))}
			</div>

			{/* SVG graph — fully responsive via viewBox */}
			<div className="relative flex-1 rounded-[20px] border border-white/8 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.055),transparent_70%)]">
				<svg
					viewBox={`0 0 ${VB_W} ${VB_H}`}
					className="h-full w-full"
					style={{ minHeight: 280 }}
					aria-label="Dependency graph"
				>
					<defs>
						<marker id="arr-block" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
							<path d="M0,0 L9,4.5 L0,9 Z" fill="#f87171" />
						</marker>
						<marker id="arr-wait" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
							<path d="M0,0 L9,4.5 L0,9 Z" fill="#6ee7b7" />
						</marker>
						<filter id="glow-amber" x="-50%" y="-50%" width="200%" height="200%">
							<feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
							<feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
						</filter>
						<filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
							<feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
							<feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
						</filter>
					</defs>

					{/* Edges */}
					{visible.map((dep: Dependency) => {
						const from = positions[dep.from]!;
						const to = positions[dep.to]!;
						const isBlocking = dep.type === "blocking";
						const isHovered = hovered === dep.id;
						const path = buildPath(from.x, from.y, to.x, to.y);

						return (
							<g
								key={dep.id}
								onMouseEnter={() => setHovered(dep.id)}
								onMouseLeave={() => setHovered(null)}
								className="cursor-pointer"
							>
								{/* Wide invisible hit target */}
								<path d={path} fill="none" stroke="transparent" strokeWidth="16" />
								<path
									d={path}
									fill="none"
									stroke={isBlocking ? "#f87171" : "#6ee7b7"}
									strokeOpacity={isHovered ? 1 : 0.55}
									strokeWidth={isHovered ? 2.8 : isBlocking ? 2.2 : 1.6}
									strokeDasharray={isBlocking ? undefined : "5 4"}
									markerEnd={isBlocking ? "url(#arr-block)" : "url(#arr-wait)"}
									style={{ transition: "stroke-opacity 0.15s, stroke-width 0.15s" }}
								/>
								{/* Midpoint label on hover */}
								{isHovered && (() => {
									const mx = (from.x + to.x) / 2;
									const my = (from.y + to.y) / 2 - 44;
									return (
										<>
											<rect x={mx - 44} y={my - 11} width={88} height={20} rx={6} fill="#0f1e33" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
											<text x={mx} y={my + 3} textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="600">
												{dep.label}
											</text>
										</>
									);
								})()}
							</g>
						);
					})}

					{/* Nodes */}
					{Object.entries(positions).map(([memberId, pos]) => {
						const member = sprint.members.find((m) => m.id === memberId);
						if (!member) return null;
						const isPrimary = pos.isPrimary;
						const blocks = blockCount[memberId] ?? 0;
						const isConnectedToHovered =
							hoveredDep?.from === memberId || hoveredDep?.to === memberId;

						// Tickets assigned to this member
						const memberTickets = sprint.tickets.filter((t) => t.assigneeId === memberId);
						const hasBlocked = memberTickets.some((t) => t.status === "Blocked");

						return (
							<g key={memberId} transform={`translate(${pos.x},${pos.y})`}>
								{/* Primary node pulse rings */}
								{isPrimary && (
									<>
										<circle r={NODE_R + 16} fill="none" stroke="#f59e0b" strokeWidth="6" opacity="0.18" />
										<circle r={NODE_R + 28} fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.1" />
									</>
								)}
								{/* Blocked warning ring */}
								{hasBlocked && !isPrimary && (
									<circle r={NODE_R + 6} fill="none" stroke="#f87171" strokeWidth="2" opacity="0.5" />
								)}
								{/* Hover highlight ring */}
								{isConnectedToHovered && (
									<circle r={NODE_R + 4} fill="none" stroke="white" strokeWidth="1.5" opacity="0.3" />
								)}
								{/* Node fill */}
								<circle
									r={NODE_R}
									fill={isPrimary ? "#0d1f38" : "#152236"}
									stroke={isPrimary ? "#f59e0b" : hasBlocked ? "#f87171" : "rgba(255,255,255,0.18)"}
									strokeWidth={isPrimary ? 3 : 1.5}
									filter={isPrimary && blocks >= 2 ? "url(#glow-amber)" : undefined}
								/>
								{/* Initials */}
								<text
									textAnchor="middle"
									dominantBaseline="central"
									fill={isPrimary ? "#fde68a" : "#cbd5e1"}
									fontSize="11"
									fontWeight="700"
									letterSpacing="0.04em"
								>
									{member.initials}
								</text>
								{/* Name below node */}
								<text
									y={NODE_R + 12}
									textAnchor="middle"
									fill="#94a3b8"
									fontSize="9"
									letterSpacing="0.08em"
								>
									{member.name.split(" ")[0]}
								</text>
								{/* Block count badge on primary */}
								{isPrimary && blocks > 0 && (
									<>
										<circle cx={NODE_R - 4} cy={-(NODE_R - 4)} r="9" fill="#dc2626" />
										<text
											x={NODE_R - 4}
											y={-(NODE_R - 4) + 1}
											textAnchor="middle"
											dominantBaseline="central"
											fill="white"
											fontSize="9"
											fontWeight="700"
										>
											{blocks}
										</text>
									</>
								)}
							</g>
						);
					})}
				</svg>
			</div>

			{/* Legend + stats row */}
			<div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
				<div className="flex gap-5">
					<div className="flex items-center gap-1.5">
						<div className="h-px w-6 bg-rose-400" />
						<span>Blocking</span>
					</div>
					<div className="flex items-center gap-1.5">
						<div className="h-px w-6 border-t-2 border-dashed border-emerald-400/70" />
						<span>Waiting on</span>
					</div>
				</div>
				<div className="flex gap-4 text-slate-500">
					<span>
						<span className="font-semibold text-rose-300">{visible.filter((d) => d.type === "blocking").length}</span> blocking
					</span>
					<span>
						<span className="font-semibold text-emerald-300">{visible.filter((d) => d.type === "waiting").length}</span> waiting
					</span>
					<span>
						<span className="font-semibold text-slate-300">{sprint.tickets.filter((t) => t.status === "Blocked").length}</span> tickets blocked
					</span>
				</div>
			</div>
		</section>
	);
}
