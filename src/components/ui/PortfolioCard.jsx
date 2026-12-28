import { ArrowUpRight } from 'lucide-react'

export default function PortfolioCard({ title, category, description, result, tags = [] }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-700/80 bg-ink-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40">
      <div className="relative flex h-52 items-end overflow-hidden bg-gradient-to-br from-ink-800 via-[#162038] to-brand-600/20 p-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.25),_transparent_60%)]" aria-hidden="true" />
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full border border-white/[0.06]" aria-hidden="true" />
        <div className="absolute -right-2 -top-2 h-20 w-20 rounded-full border border-white/[0.06]" aria-hidden="true" />
        <div className="relative">
          <p className="font-heading text-2xl font-semibold tracking-tight text-white/90">{title}</p>
          <p className="mt-1 text-sm text-slate-400">{category}</p>
        </div>
        <div className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 group-hover:border-brand-500/40 group-hover:bg-brand-500/10 group-hover:text-brand-300">
          <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-400">{category}</p>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-50">{title}</h3>
        <p className="mt-3 text-[15px] leading-7 text-slate-400">{description}</p>

        {result ? (
          <p className="mt-5 inline-flex w-fit items-center rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300 ring-1 ring-brand-500/20">
            {result}
          </p>
        ) : null}

        {tags.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-2 border-t border-ink-700/70 pt-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-slate-400 ring-1 ring-white/[0.06]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  )
}
