import { cn } from '../../lib/cn'

const variants = {
  primary:
    'bg-brand-500 text-white hover:bg-brand-400 shadow-[0_0_0_0_rgba(59,130,246,0)] hover:shadow-[0_8px_30px_rgba(59,130,246,0.28)] hover:-translate-y-0.5 active:translate-y-0 btn-shine',
  secondary:
    'bg-transparent text-slate-100 border border-ink-700 hover:border-brand-500/60 hover:text-white hover:bg-white/[0.04] hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-slate-200 hover:text-white hover:bg-white/[0.05]',
}

const sizes = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  href,
  className,
  children,
  type,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 ease-out',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
    'disabled:opacity-60 disabled:pointer-events-none disabled:transform-none',
    variants[variant],
    sizes[size],
    className,
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <Component type={type || (Component === 'button' ? 'button' : undefined)} className={classes} {...props}>
      {children}
    </Component>
  )
}
