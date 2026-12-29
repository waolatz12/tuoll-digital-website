import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  Users,
  Layers,
  Code2,
  AlertCircle,
} from 'lucide-react'
import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import ProjectVisual from '../components/portfolio/ProjectVisual'
import { projects } from '../data/projects'

function CaseStudy({ project }) {
  return (
    <article
      id={project.slug}
      className="scroll-mt-28 overflow-hidden rounded-3xl border border-ink-700/80 bg-ink-900/50"
    >
      {/* Case study header */}
      <div className="border-b border-ink-700/70 p-7 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300 ring-1 ring-amber-400/20">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              {project.name}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{project.summary}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Button as={Link} to="/contact" variant="primary" size="md">
              Discuss a similar solution
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-14 p-7 sm:p-10 lg:p-12">
        {/* Conceptual visual */}
        <div>
          <ProjectVisual project={project} />
          {!project.image ? (
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Note: InventMap&apos;s user interface is still being developed, so no live screenshots are
              available yet. The visual above is a conceptual illustration of the intended layout, not a
              screenshot of a finished application.
            </p>
          ) : null}
        </div>

        {/* Overview, Problem, Solution */}
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          <div>
            <h3 className="text-lg font-semibold text-slate-50">Project overview</h3>
            <p className="mt-3 text-[15px] leading-7 text-slate-400">{project.overview}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-50">The business problem</h3>
            <p className="mt-3 text-[15px] leading-7 text-slate-400">{project.problem}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-50">Proposed solution</h3>
            <p className="mt-3 text-[15px] leading-7 text-slate-400">{project.solution}</p>
          </div>
        </div>

        {/* Key capabilities & users */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-ink-700/70 bg-ink-950/50 p-6 sm:p-8 lg:col-span-8">
            <div className="flex items-center gap-3">
              <Layers size={20} className="text-brand-400" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-slate-50">Key capabilities being built</h3>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              The modules InventMap is designed to deliver once development is complete:
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.keyCapabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex items-start gap-2.5 rounded-xl border border-ink-700/60 bg-ink-900/40 px-4 py-3 text-sm text-slate-200"
                >
                  <CircleDashed size={16} className="mt-0.5 flex-shrink-0 text-brand-400" aria-hidden="true" />
                  <span>{capability}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-ink-700/70 bg-ink-950/50 p-6 sm:p-8 lg:col-span-4">
            <div className="flex items-center gap-3">
              <Users size={20} className="text-brand-400" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-slate-50">Target users</h3>
            </div>
            <p className="mt-2 text-sm text-slate-400">Designed for the people who run daily operations:</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.targetUsers.map((user) => (
                <span
                  key={user}
                  className="rounded-full border border-ink-700 bg-ink-900/70 px-3 py-1.5 text-xs text-slate-300"
                >
                  {user}
                </span>
              ))}
            </div>

            <div className="mt-8 border-t border-ink-700/70 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Built to be an internal tool
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                This is an internal business management system—not an e-commerce website.
              </p>
            </div>
          </div>
        </div>

        {/* Honest status: completed vs planned */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-emerald-400" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-slate-50">Implemented in the codebase so far</h3>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Verified against the current InventMap repository (not yet deployed or live):
            </p>
            <ul className="mt-5 space-y-3">
              {project.completedFeatures.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-slate-300">
                  <CheckCircle2 size={17} className="mt-1 flex-shrink-0 text-emerald-400/80" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-ink-700/70 bg-ink-950/50 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <CircleDashed size={20} className="text-brand-400" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-slate-50">Planned or under development</h3>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Modules still being built—these are not complete yet:
            </p>
            <ul className="mt-5 space-y-3">
              {project.plannedFeatures.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-slate-400">
                  <CircleDashed size={17} className="mt-1 flex-shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech stack & contribution */}
        <div className="grid gap-10 border-t border-ink-700/70 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Code2 size={20} className="text-brand-400" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-slate-50">Technologies used</h3>
            </div>
            <p className="mt-3 text-[15px] leading-7 text-slate-400">
              Selected for reliability, a mature backend ecosystem, and clean API design.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-brand-500/10 px-3.5 py-2 text-sm font-medium text-brand-300 ring-1 ring-brand-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.note ? (
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-ink-700/70 bg-ink-950/50 p-4">
                <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-amber-300/80" aria-hidden="true" />
                <p className="text-xs leading-6 text-slate-400">{project.note}</p>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-lg font-semibold text-slate-50">Development contribution</h3>
            <p className="mt-3 text-[15px] leading-7 text-slate-400">
              Designed and developed by Tuoll Digital&apos;s founder as an ongoing product and engineering
              project.
            </p>
            <ul className="mt-6 space-y-3">
              {project.contribution.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-slate-300">
                  <CheckCircle2 size={17} className="mt-1 flex-shrink-0 text-brand-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Portfolio() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-700/60">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 right-1/4 h-[420px] w-[640px] rounded-full bg-brand-500/10 blur-3xl" />
        </div>
        <Container className="relative py-20 md:py-28">
          <SectionHeading
            align="left"
            eyebrow="Portfolio"
            title="Practical systems, built with care"
            description="A look at what we are building and the business problems we focus on. We share real, honest project details—including what is complete and what is still in development."
            className="max-w-3xl"
          />
        </Container>
      </section>

      <section className="section-padding">
        <Container className="space-y-12">
          {projects.map((project) => (
            <CaseStudy key={project.slug} project={project} />
          ))}
        </Container>
      </section>

      <section className="border-t border-ink-700/60 bg-ink-900/40">
        <Container className="py-20 md:py-24">
          <div className="rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-500/15 via-ink-900 to-ink-950 p-8 text-center sm:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">Your project next</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              Have a business software idea? Let&apos;s talk.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Whether you need an inventory system, a custom internal tool, or a way to automate a
              manual process, we can discuss what will work best for your business.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button as={Link} to="/contact" size="lg">
                Discuss a similar solution
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
