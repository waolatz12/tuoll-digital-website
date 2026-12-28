import { cn } from '../../lib/cn'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  as: Tag = 'h2',
  className,
}) {
  const centered = align === 'center'

  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <p className="mb-4 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-brand-400">
          <span className="h-px w-8 bg-brand-500/70" aria-hidden="true" />
          {eyebrow}
          {centered && <span className="h-px w-8 bg-brand-500/70" aria-hidden="true" />}
        </p>
      ) : null}
      <Tag className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
        {title}
      </Tag>
      {description ? (
        <p className={cn('mt-5 text-base leading-7 text-slate-400 sm:text-lg', centered && 'mx-auto')}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
