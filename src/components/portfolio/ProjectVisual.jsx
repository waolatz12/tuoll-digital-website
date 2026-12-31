export default function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className="overflow-hidden rounded-2xl border border-ink-700/80 bg-ink-900/50">
        <img
          src={project.image}
          alt={`${project.name} application screenshot`}
          className="w-full object-cover"
        />
      </div>
    )
  }

  if (project.kind === 'professional-contribution') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-ink-700/80 bg-gradient-to-br from-ink-900 via-ink-950 to-violet-500/[0.06] p-7 sm:p-10">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-400/10 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-violet-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-300 ring-1 ring-violet-400/20">
              Neutral visual placeholder
            </span>
            <p className="mt-4 font-heading text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
              {project.name}
            </p>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
              {project.category}. No product screenshots, logos, or confidential internal screens are shown.
            </p>
          </div>
          <div className="flex flex-shrink-0 items-center gap-3" aria-hidden="true">
            {['API', 'Workflow', 'Data'].map((label, i) => (
              <div key={label} className="flex items-center gap-3">
                <div className="rounded-xl border border-ink-700 bg-ink-900/80 px-3.5 py-3 text-center">
                  <span className="text-[11px] font-medium tracking-wide text-slate-300">{label}</span>
                  <div className={`mx-auto mt-2 h-1 w-8 rounded-full ${i === 1 ? 'bg-violet-400/70' : 'bg-brand-400/60'}`} />
                </div>
                {i < 2 ? <span className="h-px w-4 bg-ink-700" /> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink-700/80 bg-ink-950 shadow-2xl shadow-black/30">
      <div className="flex items-center justify-between border-b border-ink-700/80 bg-ink-900 px-5 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
        </div>
        <span className="text-[11px] font-medium text-slate-400">Conceptual interface preview</span>
        <span className="rounded-full bg-brand-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-300 ring-1 ring-brand-500/20">
          Not a live screenshot
        </span>
      </div>

      <div className="grid grid-cols-12 text-left" aria-hidden="true">
        <aside className="col-span-3 hidden border-r border-ink-800 bg-ink-900/50 p-4 sm:block">
          <div className="h-5 w-20 rounded bg-brand-500/30" />
          <div className="mt-6 space-y-2.5">
            {['Overview', 'Products', 'Warehouses', 'Transfers', 'Orders', 'Suppliers'].map((item, i) => (
              <div
                key={item}
                className={`rounded-md px-2.5 py-1.5 text-[11px] ${
                  i === 0 ? 'bg-brand-500/15 text-brand-300' : 'text-slate-500'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </aside>

        <div className="col-span-12 p-4 sm:col-span-9 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-400">Illustrative layout concept</p>
              <p className="mt-1 font-heading text-sm font-semibold text-slate-200">Inventory workspace</p>
            </div>
            <div className="rounded-md bg-brand-500/15 px-3 py-1 text-[10px] font-medium text-brand-300">
              Illustrative data only
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {['Products', 'Warehouses', 'Stock movements'].map((label) => (
              <div key={label} className="rounded-lg border border-ink-800 bg-ink-900/60 p-3">
                <p className="text-[10px] text-slate-500">{label}</p>
                <div className="mt-2.5 h-3 w-14 rounded bg-slate-700/50" />
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-ink-800 bg-ink-900/60 p-4">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">Operations overview</p>
            <div className="mt-3 flex h-20 items-end gap-2">
              {[35, 52, 44, 68, 60, 74, 55, 82].map((h, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t bg-gradient-to-t from-brand-500/20 to-brand-400/50"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
