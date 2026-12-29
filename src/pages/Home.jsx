import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import ServiceCard from '../components/ui/ServiceCard'
import PortfolioCard from '../components/ui/PortfolioCard'
import Button from '../components/ui/Button'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-700/60">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-600/10 blur-3xl" />
        </div>
        <Container className="relative py-24 md:py-32">
          <p className="mb-5 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-brand-400">
            <span className="h-px w-8 bg-brand-500/70" aria-hidden="true" />
            Tuoll Digital
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Build smarter systems.{' '}
            <span className="text-brand-400">Run a better business.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            We help businesses simplify operations, reduce repetitive manual work, and improve
            productivity through custom software, integrations, and intelligent automation.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button as={Link} to="/contact" size="lg">
              Start a project
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button as={Link} to="/portfolio" variant="secondary" size="lg">
              View our work
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Services built around how you work"
            description="From custom applications to intelligent automation, we build practical solutions that remove friction and help your business move faster."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding border-t border-ink-700/60 bg-ink-900/30">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Our work"
              title="Solutions that deliver real results"
              description="A look at the kind of systems we build to help teams work smarter and scale with confidence."
              align="left"
            />
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-brand-400 transition-colors hover:text-brand-300 md:self-auto"
            >
              View all projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <PortfolioCard key={project.slug || project.name} {...project} />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
