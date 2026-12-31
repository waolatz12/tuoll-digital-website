import { ArrowUpRight } from 'lucide-react'

export default function ServiceCard({ icon: Icon, title, summary, description }) {
  const text = summary || description
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-700/80 bg-ink-900/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:bg-ink-800/80 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-500/0 blur-2xl transition-colors duration-500 group-hover:bg-brand-500/10" aria-hidden="true" />
      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/20 transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-500/15 group-hover:text-brand-300 group-hover:ring-brand-500/30">
        <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-slate-50">{title}</h3>
      <p className="mt-3 text-[15px] leading-7 text-slate-400">{text}</p>
      <div className="mt-6 flex items-center gap-2 text-sm font-medium text-brand-400 opacity-0 transition-all duration-300 group-hover:opacity-100">
        <span>Learn more</span>
        <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </article>
  )
}
