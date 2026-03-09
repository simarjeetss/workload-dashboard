const navItems = [
  { name: "Dashboard", active: true, icon: "▦" },
  { name: "Teams", active: false, icon: "◎" },
  { name: "Projects", active: false, icon: "□" },
  { name: "Dependencies", active: false, icon: "⇄" },
  { name: "Settings", active: false, icon: "⚙" },
];

export function SideNav() {
  return (
    <aside className="glass-panel ring-highlight sticky top-4 hidden h-[calc(100vh-2rem)] w-[240px] shrink-0 flex-col rounded-[30px] p-4 lg:flex">
      <div className="mb-8 flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-3 py-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-300/80 to-blue-500/70 text-lg font-semibold text-slate-950">
          ⟠
        </div>
        <div>
          <p className="display-title text-sm font-semibold text-white">Jira Workload Heatmap</p>
          <p className="text-xs text-slate-400">& Dependency Flow</p>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            type="button"
            className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${
              item.active
                ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                : "text-slate-400 hover:bg-white/6 hover:text-white"
            }`}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto rounded-[24px] border border-sky-300/15 bg-gradient-to-br from-sky-400/8 to-emerald-400/6 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-200/70">Demo mode</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Using realistic synthetic sprint data so the story stays crisp and fast for the hackathon demo.
        </p>
      </div>
    </aside>
  );
}