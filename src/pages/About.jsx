import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Target,
  Compass,
  Layers,
  Code2,
  Plug,
  Workflow,
  Quote,
  CheckCircle2,
} from 'lucide-react'
import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'

const problems = [
  {
    title: 'Repetitive manual work',
    description:
      'Time spent copying data between spreadsheets, sending manual follow-ups, or repeating routine tasks takes energy away from running and growing the business.',
  },
  {
    title: 'Limited visibility',
    description:
      "When information lives in notebooks, disconnected spreadsheets, or different people's heads, it becomes hard to know what is happening across stock, sales, or operations.",
  },
  {
    title: 'Disconnected tools',
    description:
      'Using multiple tools that do not talk to each other creates duplicate work, inconsistent records, and avoidable errors.',
  },
  {
    title: 'Generic software that does not fit',
    description:
      'Off-the-shelf tools sometimes force businesses to change how they work, or charge for features they never use.',
  },
]

const principles = [
  {
    icon: Compass,
    title: 'Understand the business before choosing technology',
    description:
      'We listen first. Before recommending any tool, framework, or feature, we take time to understand how your team works, where the bottlenecks are, and what outcome matters most to you. Not every problem needs complex software—and not every application needs AI.',
  },
  {
    icon: Code2,
    title: 'Practical, reliable, and maintainable',
    description:
      "We aim to write clean, well-structured code that solves today's problem without creating tomorrow's headache. Solutions should be dependable to use and straightforward to maintain and extend over time.",
  },
  {
    icon: Layers,
    title: 'Built step by step, with clear priorities',
    description:
      'We focus on the core problems first and deliver in clear, manageable stages. That makes it easier to get value early, gather feedback, and refine the solution as your business needs evolve.',
  },
]

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-700/60">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="ambient-drift absolute -top-24 left-1/3 h-[480px] w-[720px] rounded-full bg-brand-500/12 blur-3xl" />
        </div>
        <Container className="relative py-20 md:py-28">
          <div className="max-w-3xl">
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-brand-400">
                <span className="h-px w-8 bg-brand-500/70" aria-hidden="true" />
                About Tuoll Digital
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
                A founder-led software partner focused on{' '}
                <span className="text-brand-400">making business simpler.</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Tuoll Digital is a growing, founder-led digital solutions business helping businesses
                simplify operations, reduce repetitive manual work, and improve productivity through
                custom business software, system integrations, and intelligent automation.
              </p>
              <p className="mt-4 max-w-2xl text-[16px] leading-7 text-slate-400">
                We work closely with Nigerian SMEs, distributors, retailers, professional service
                businesses, and organizations that still rely heavily on manual processes.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-500/12 via-ink-900/80 to-ink-950 p-8 sm:p-12 lg:p-16">
              <Quote size={44} className="text-brand-400/40" aria-hidden="true" />
              <blockquote className="mt-6 max-w-4xl font-heading text-2xl font-medium leading-relaxed text-slate-50 sm:text-3xl lg:text-[2.1rem] lg:leading-[1.35]">
                &ldquo;We believe technology should make running a business simpler, not more
                complicated. Our goal is to help businesses replace inefficient manual processes with
                practical digital solutions that improve visibility, productivity and growth.&rdquo;
              </blockquote>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding border-t border-ink-700/60 bg-ink-900/30">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">Why we exist</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                  Built to close the gap between how businesses work and the tools they use.
                </h2>
                <p className="mt-6 text-[16px] leading-8 text-slate-300">
                  Many growing businesses outgrow spreadsheets and manual workflows long before they can
                  find software that truly fits their operations. Some end up with generic tools that are
                  either too rigid or too complex, while others keep managing critical tasks by hand.
                </p>
                <p className="mt-4 text-[16px] leading-8 text-slate-400">
                  Tuoll Digital exists to bridge that gap. We help businesses move away from inefficient
                  manual processes toward software, integrations, and automation that genuinely fit how
                  they operate.
                </p>
                <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-ink-700/80 bg-ink-900/70 px-5 py-4">
                  <Target size={22} className="text-brand-400" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-200">
                    Focused on outcomes, not unnecessary complexity.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <h3 className="text-lg font-semibold text-slate-50">The business problems we aim to solve</h3>
              </Reveal>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {problems.map((problem, i) => (
                  <Reveal key={problem.title} delay={i * 60}>
                    <div className="h-full rounded-2xl border border-ink-700/80 bg-ink-950/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/30">
                      <h4 className="text-lg font-semibold text-slate-100">{problem.title}</h4>
                      <p className="mt-3 text-[15px] leading-7 text-slate-400">{problem.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="How we think about building software"
              description="Our commitment is to understand business needs before recommending technology. Everything we build is guided by practical value and long-term maintainability."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {principles.map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-ink-700/80 bg-ink-900/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/30 sm:p-8">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/20">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold leading-snug text-slate-50">{item.title}</h3>
                    <p className="mt-4 text-[15px] leading-7 text-slate-400">{item.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="section-padding border-t border-ink-700/60 bg-ink-900/30">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">What we focus on</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                  Custom software, integrations, and automation.
                </h2>
                <p className="mt-5 text-[16px] leading-8 text-slate-300">
                  We concentrate on the areas where technology makes the clearest difference to daily
                  business operations. We also build custom websites for small and medium businesses that
                  need a professional, dependable online presence.
                </p>
                <div className="mt-8">
                  <Button as={Link} to="/services" variant="secondary" size="md">
                    Explore our services
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-3">
              {[
                {
                  icon: Code2,
                  title: 'Custom software',
                  points: ['Business management systems', 'Inventory and dashboards', 'Custom business websites'],
                },
                {
                  icon: Workflow,
                  title: 'Automation',
                  points: ['Approvals & notifications', 'Reporting workflows', 'Reduce repetitive tasks'],
                },
                {
                  icon: Plug,
                  title: 'Integrations',
                  points: ['Connect existing tools', 'Consistent data flow', 'Backend & REST APIs'],
                },
              ].map((group, i) => {
                const Icon = group.icon
                return (
                  <Reveal key={group.title} delay={i * 70}>
                    <div className="h-full rounded-2xl border border-ink-700/80 bg-ink-950/60 p-6">
                      <Icon size={22} className="text-brand-400" aria-hidden="true" />
                      <h3 className="mt-4 text-lg font-semibold text-slate-50">{group.title}</h3>
                      <ul className="mt-4 space-y-2.5">
                        {group.points.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-sm leading-6 text-slate-400">
                            <CheckCircle2 size={15} className="mt-1 flex-shrink-0 text-brand-400/80" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-ink-700/60">
        <Container className="py-20 md:py-24">
          <Reveal>
            <div className="rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-500/12 via-ink-900 to-ink-950 p-8 text-center sm:p-14">
              <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                Let&apos;s talk about how your business works.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                If manual processes or disconnected tools are slowing your team down, let&apos;s have a
                straightforward conversation about what can be improved.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Button as={Link} to="/contact" size="lg">
                  Get in touch
                  <ArrowRight size={18} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
