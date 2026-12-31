import { Mail, Clock, MessageSquareText } from 'lucide-react'
import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'
import LinkedInIcon from '../components/ui/LinkedInIcon'
import ContactForm from '../components/contact/ContactForm'
import Reveal from '../components/ui/Reveal'

const contactPoints = [
  {
    icon: Mail,
    title: 'Email us',
    description: 'For project enquiries and general questions.',
    value: 'hello@tuolldigital.com',
    href: 'mailto:hello@tuolldigital.com',
  },
  {
    icon: LinkedInIcon,
    title: 'LinkedIn',
    description: 'Connect with us and follow our updates.',
    value: 'Tuoll Digital on LinkedIn',
    href: 'https://www.linkedin.com/company/tuoll-digital/',
    external: true,
  },
  {
    icon: Clock,
    title: 'Response time',
    description: 'We usually reply within 1-2 business days.',
    value: 'Mon – Fri, business hours',
  },
  {
    icon: MessageSquareText,
    title: 'What to include',
    description: 'A quick overview of your goals, challenges, and timeline helps us respond with clarity.',
    value: 'The more context, the better',
  },
]

export default function Contact() {
  return (
    <section className="relative overflow-hidden section-padding">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="ambient-drift absolute -top-32 right-[8%] h-[420px] w-[620px] rounded-full bg-brand-500/10 blur-3xl" />
      </div>
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something better"
            description="Tell us about your goals and we'll help you find the right solution. No pressure, no jargon—just a clear conversation."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="rounded-2xl border border-ink-700/80 bg-ink-900/40 p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">Get in touch</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-50">
                Ready to simplify how your business runs?
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-slate-400">
                Whether you need a custom application, an integration, or a smarter way to handle
                repetitive work, we&apos;re here to help you figure out the right next step.
              </p>

              <div className="mt-8 space-y-6">
                {contactPoints.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="flex gap-4">
                      <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/20">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-100">{item.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-400">{item.description}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="mt-2 inline-flex text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-2 text-sm font-medium text-slate-300">{item.value}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-brand-500/20 bg-gradient-to-br from-brand-500/10 to-transparent p-6">
              <p className="text-sm font-semibold text-slate-100">A practical partner, not just a vendor</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                We focus on solutions that fit your operations and deliver measurable value—without unnecessary complexity.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-8">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
