import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import ServiceCard from '../components/ui/ServiceCard'
import PortfolioCard from '../components/ui/PortfolioCard'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import HeroIllustration from '../components/ui/HeroIllustration'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

const highlights = [
  'Custom software built around your workflow',
  'Automation that reduces manual work',
  'Integrations that connect your tools',
]

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-700/60">
        {/* ambient background */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-grid opacity-60" />
          <div className="ambient-drift absolute -top-28 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl" />
          <div className="ambient-drift-slow absolute bottom-0 right-[10%] h-72 w-72 rounded-full bg-brand-600/12 blur-3xl" />
          <div className="absolute left-[8%] top-24 h-40 w-40 rounded-full bg-cyan-400/5 blur-2xl" />
        </div>

        <Container className="relative py-20 md:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="mb-5 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-brand-400">
                  <span className="h-px w-8 bg-brand-500/70" aria-hidden="true" />
                  Tuoll Digital
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                  Build smarter systems.{' '}
                  <span className="bg-gradient-to-r from-brand-400 to-cyan-300 bg-clip-text text-transparent">
                    Run a better business.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
                  We help businesses simplify operations, reduce repetitive manual work, and improve
                  productivity through custom software, integrations, and intelligent automation.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Button as={Link} to="/contact" size="lg">
                    Start a project
                    <ArrowRight size={18} aria-hidden="true" />
                  </Button>
                  <Button as={Link} to="/portfolio" variant="secondary" size="lg">
                    View our work
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={280}>
                <ul className="mt-10 flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 size={16} className="flex-shrink-0 text-brand-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={180} className="lg:col-span-5">
              <div className="relative mx-auto max-w-[560px] lg:max-w-none">
                <div className="absolute -inset-4 rounded-full bg-brand-500/10 blur-2xl" aria-hidden="true" />
                <HeroIllustration className="relative w-full" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Services built around how you work"
              description="From custom applications to intelligent automation, we build practical solutions that remove friction and help your business move faster."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 70}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding border-t border-ink-700/60 bg-ink-900/30">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Our work"
                title="Building practical solutions that matter"
                description="A look at the products we are building and the professional engineering work we have contributed to."
                align="left"
              />
            </Reveal>
            <Reveal delay={100}>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 self-start text-sm font-medium text-brand-400 transition-colors hover:text-brand-300 md:self-auto"
              >
                View all projects
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.slug || project.name} delay={index * 90}>
                <PortfolioCard {...project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-ink-700/60">
        <Container className="py-20 md:py-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-500/12 via-ink-900 to-ink-950 p-8 text-center sm:p-14">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/10 blur-3xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">Let&apos;s work together</p>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                Ready to simplify how your business runs?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                Tell us about the process you want to improve. We&apos;ll help you find a practical, reliable solution.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Button as={Link} to="/contact" size="lg">
                  Start a conversation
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
