import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Search,
  Rocket,
  HeadphonesIcon,
  Layers,
  Code2,
  TestTube,
  Compass,
} from 'lucide-react'
import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import ServiceCard from '../components/ui/ServiceCard'
import { services } from '../data/services'

// Keep the four requested core cards prominent, with software integrations and
// custom websites covered clearly in the overview and supporting sections.
const coreDetailed = [services[0], services[1], services[2], services[4]]

const processSteps = [
  {
    icon: Search,
    number: '01',
    title: 'Understand the business problem',
    description:
      'We start by learning how your business operates today—where time is lost, where errors happen, and what a better outcome looks like for your team.',
  },
  {
    icon: Compass,
    number: '02',
    title: 'Define the solution',
    description:
      'We agree on a clear scope and practical plan, recommending only the technology that genuinely fits your needs, budget, and goals.',
  },
  {
    icon: Code2,
    number: '03',
    title: 'Develop',
    description:
      'We build the solution in focused stages so you can see progress early and keep everything grounded in real business workflows.',
  },
  {
    icon: TestTube,
    number: '04',
    title: 'Test',
    description:
      'We test functionality and real-world scenarios carefully to catch issues before they affect your day-to-day operations.',
  },
  {
    icon: Rocket,
    number: '05',
    title: 'Deploy',
    description:
      'We handle deployment and setup so your team can start using the solution confidently, with a smooth transition from existing processes.',
  },
  {
    icon: HeadphonesIcon,
    number: '06',
    title: 'Support',
    description:
      'We stay available after launch to help resolve issues, make improvements, and support your business as your needs evolve.',
  },
]

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-700/60">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 left-1/4 h-[480px] w-[720px] rounded-full bg-brand-500/15 blur-3xl" />
        </div>
        <Container className="relative py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-brand-400">
              <span className="h-px w-8 bg-brand-500/70" aria-hidden="true" />
              Our Services
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Practical software and automation for{' '}
              <span className="text-brand-400">smoother operations.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Tuoll Digital helps businesses simplify operations, reduce repetitive manual work, and
              improve productivity through custom business software, system integrations, and
              intelligent automation.
            </p>
            <p className="mt-4 max-w-2xl text-[16px] leading-7 text-slate-400">
              We work with Nigerian SMEs, distributors, retailers, and professional service businesses
              that want to replace manual processes with dependable digital tools—without unnecessary
              complexity.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button as={Link} to="/contact" size="lg">
                Discuss your needs
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button as={Link} to="/portfolio" variant="secondary" size="lg">
                View our work
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Services overview */}
      <section className="section-padding">
        <Container>
          <SectionHeading
            eyebrow="What we offer"
            title="Services built around real business problems"
            description="Whether you need a tailored internal system, fewer manual tasks, a more reliable website, or a way to connect your existing tools, we focus on practical solutions that fit how you work."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </Container>
      </section>

      {/* Detailed service sections */}
      <section className="section-padding border-t border-ink-700/60 bg-ink-900/30">
        <Container>
          <SectionHeading
            eyebrow="In detail"
            title="What we can build for your business"
            description="A closer look at how our core services help you reduce manual work, improve visibility, and run a more efficient operation."
            align="left"
          />

          <div className="mt-12 space-y-6">
            {coreDetailed.map((service, index) => {
              const Icon = service.icon
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-28 rounded-2xl border border-ink-700/80 bg-ink-900/60 p-7 md:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/20">
                          <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                          Service {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="mt-6 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-4 text-[16px] leading-8 text-slate-300">{service.description}</p>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="rounded-xl border border-ink-700/70 bg-ink-950/60 p-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
                          Examples of what this covers
                        </p>
                        <ul className="mt-5 space-y-3.5">
                          {service.points.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-[15px] leading-6 text-slate-300">
                              <CheckCircle2 size={18} className="mt-1 flex-shrink-0 text-brand-400" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-ink-700/70 bg-ink-950/50 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/20">
                  <Layers size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">{services[3].title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-slate-400">
                    {services[3].summary} We connect existing business tools and backend systems through
                    REST APIs so information flows where it needs to, reducing duplicate entry and manual transfers.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-ink-700/70 bg-ink-950/50 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/20">
                  <Code2 size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">Custom websites for small and medium businesses</h3>
                  <p className="mt-2 text-[15px] leading-7 text-slate-400">
                    Alongside internal software, we also design and build custom websites for small and
                    medium businesses. Whether you need a professional company website to present your
                    services clearly or a tailored site connected to your business processes, we focus on
                    clarity, credibility, and making it easy for customers to reach you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="section-padding">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="A clear, practical approach from idea to support"
            description="We keep projects structured and transparent, with a focus on solving the business problem at each stage."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-ink-700/80 bg-ink-900/50 p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/20">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="font-heading text-sm font-semibold text-slate-500">{step.number}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-slate-50">{step.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-slate-400">{step.description}</p>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-ink-700/60 bg-ink-900/40">
        <Container className="py-20 md:py-24">
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-500/15 via-ink-900 to-ink-950 p-8 text-center sm:p-14">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              Ready to simplify how your business runs?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Let&apos;s talk about the processes slowing you down and explore a practical software,
              integration, or automation solution for your business.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button as={Link} to="/contact" size="lg">
                Discuss your software or automation needs
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
