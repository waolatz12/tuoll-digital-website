import Container from '../components/layout/Container'
import SectionHeading from '../components/ui/SectionHeading'

function PageShell({ eyebrow, title, description }) {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-ink-700/80 bg-ink-900/50 p-10 text-center">
          <p className="text-slate-400">This page is coming next. The full layout will be built in the next step.</p>
        </div>
      </Container>
    </section>
  )
}

export function Services() {
  return <PageShell eyebrow="Services" title="What we can build for you" description="Practical software, integrations, and automation designed around your business goals." />
}

export function Portfolio() {
  return <PageShell eyebrow="Portfolio" title="Work that speaks for itself" description="A selection of projects showing how we help businesses operate smarter." />
}

export function About() {
  return <PageShell eyebrow="About" title="A partner focused on real outcomes" description="We combine technical craft with a practical understanding of how businesses run." />
}

export function Contact() {
  return <PageShell eyebrow="Contact" title="Let's build something better" description="Tell us about your goals and we'll help you find the right solution." />
}
