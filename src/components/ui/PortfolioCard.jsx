import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink, FlaskConical, Briefcase } from 'lucide-react'

const statusStyles = {
  'In development': 'bg-amber-400/10 text-amber-300 ring-amber-400/20',
  'Live platform': 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20',
}

const kindStyles = {
  independent: 'bg-brand-500/10 text-brand-300 ring-brand-500/20',
  'professional-contribution': 'bg-violet-400/10 text-violet-300 ring-violet-400/20',
}

export default function PortfolioCard({
  slug,
  name,
  title,
  category,
  summary,
  description,
  status,
  kind,
  kindLabel,
  tags = [],
  technologies = [],
  liveUrl,
  publicLinkApproved,
}) {
  const displayTitle = name || title
  const displayDescription = summary || description
  const badgeClass = statusStyles[status] || 'bg-brand-500/10 text-brand-300 ring-brand-500/20'
  const kindClass = kindStyles[kind] || kindStyles.independent
  const pills = (tags.length ? tags : technologies).slice(0, 4)
  const isContribution = kind === 'professional-contribution'
  const KindIcon = isContribution ? Briefcase : FlaskConical
  const Wrapper = slug ? Link : 'article'
  const wrapperProps = slug ? { to: `/portfolio#${slug}` } : {}

  return (
    <Wrapper
      {...wrapperProps}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-700/80 bg-ink-900/60 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-[0_16px_45px_rgba(0,0,0,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
      aria-label={slug ? `View ${displayTitle} case study` : undefined}
    >
      <div
        className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-ink-800 via-[#162038] ${
          isContribution ? 'to-violet-500/15' : 'to-brand-600/20'
        }`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div
          className={`absolute inset-0 ${
            isContribution
              ? 'bg-[radial-gradient(ellipse_at_top_right,_rgba(167,139,250,0.22),_transparent_60%)]'
              : 'bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.28),_transparent_60%)]'
          }`}
        />
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full border border-white/[0.06] transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute -left-8 -bottom-8 h-28 w-28 rounded-full border border-white/[0.05]" />
        <div
          className={`relative inline-flex h-16 w-16 items-center justify-center rounded-2xl border backdrop-blur-sm transition-all duration-300 group-hover:scale-105 ${
            isContribution
              ? 'border-violet-400/25 bg-violet-400/10 text-violet-300'
              : 'border-brand-500/25 bg-brand-500/10 text-brand-300'
          }`}
        >
          <KindIcon size={30} strokeWidth={1.6} />
        </div>
        <div className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 group-hover:border-brand-500/40 group-hover:bg-brand-500/10 group-hover:text-brand-300">
          <ArrowUpRight size={16} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          {kindLabel ? (
            <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ring-1 ${kindClass}`}>
              {kindLabel}
            </span>
          ) : null}
          {status ? (
            <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ${badgeClass}`}>
              {status}
            </span>
          ) : null}
        </div>

        <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-50">{displayTitle}</h3>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-400">{category}</p>
        <p className="mt-3 text-[15px] leading-7 text-slate-400">{displayDescription}</p>

        <div className="mt-auto pt-6">
          {pills.length > 0 ? (
            <div className="flex flex-wrap gap-2 border-t border-ink-700/70 pt-5">
              {pills.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-slate-400 ring-1 ring-white/[0.06]"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-400">
              View case study
              <ArrowUpRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
            {liveUrl && publicLinkApproved ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <ExternalLink size={13} aria-hidden="true" />
                Public link
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </Wrapper>
  )
}
