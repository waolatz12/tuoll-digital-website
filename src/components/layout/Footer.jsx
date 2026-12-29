import { Link } from 'react-router-dom'
import { Mail, ArrowUpRight } from 'lucide-react'
import LinkedInIcon from '../ui/LinkedInIcon'
import { navLinks } from '../../data/navigation'
import { services } from '../../data/services'
import Container from './Container'
import logo from '../../assets/logo.svg'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-700/70 bg-ink-950">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center" aria-label="Tuoll Digital home">
              <img src={logo} alt="Tuoll Digital" className="h-9 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-slate-400">
              We help businesses simplify operations, reduce repetitive manual work, and improve
              productivity through custom software and intelligent automation.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <a
                href="mailto:hello@tuolldigital.com"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition-colors hover:text-brand-400"
              >
                <Mail size={16} aria-hidden="true" className="text-brand-400" />
                hello@tuolldigital.com
              </a>
              <a
                href="https://www.linkedin.com/company/tuoll-digital/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition-colors hover:text-brand-400"
                aria-label="Visit Tuoll Digital on LinkedIn (opens in a new tab)"
              >
                <LinkedInIcon size={16} className="text-brand-400" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="text-sm font-semibold text-slate-100">Company</p>
              <ul className="mt-5 space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-100">Services</p>
              <ul className="mt-5 space-y-3">
                {services.slice(0, 4).map((service) => (
                  <li key={service.title}>
                    <Link
                      to="/services"
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-100">Get in touch</p>
              <p className="mt-5 text-sm leading-7 text-slate-400">
                Have a project in mind? Let&apos;s build something that makes your business run
                better.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
              >
                Start a project
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink-700/70 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">&copy; {year} Tuoll Digital. All rights reserved.</p>
          <p className="text-sm text-slate-500">Built for clarity, efficiency, and growth.</p>
        </div>
      </Container>
    </footer>
  )
}
