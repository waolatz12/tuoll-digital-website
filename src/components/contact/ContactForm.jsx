import { useState } from 'react'
import { Send, LoaderCircle, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react'
import Button from '../ui/Button'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

const serviceOptions = [
  'Custom Business Software',
  'Business Process Automation',
  'Backend and API Development',
  'Software Integrations',
  'AI Solutions and Integrations',
  'Other',
]

const budgetOptions = [
  'Under $2,000',
  '$2,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Not sure yet',
]

const initialValues = {
  name: '',
  email: '',
  company: '',
  service: '',
  budget: '',
  message: '',
  botcheck: false,
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name is a bit too short.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!isValidEmail(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.service) {
    errors.service = 'Please select a service.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please tell us a bit about your project.'
  } else if (values.message.trim().length < 20) {
    errors.message = 'Please add a bit more detail (at least 20 characters).'
  }

  return errors
}

function Field({ label, htmlFor, required, error, hint, children }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={htmlFor} className="text-sm font-medium text-slate-200">
          {label}
          {required ? <span className="ml-1 text-brand-400">*</span> : null}
        </label>
        {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </div>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-2 text-sm text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const inputBase =
  'w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-[15px] text-slate-100 placeholder:text-slate-500 transition-colors duration-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20'

function inputClassName(hasError) {
  return `${inputBase} ${hasError ? 'border-red-500/70' : 'border-ink-700 hover:border-ink-600'}`
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState('')

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value

    setValues((prev) => ({ ...prev, [name]: nextValue }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }

    if (status === 'error') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    // Only validate known fields on blur.
    if (!['name', 'email', 'service', 'message'].includes(name)) return
    const fieldErrors = validate(values)
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      return
    }

    // Honeypot: if a bot filled this hidden field, silently pretend success.
    if (values.botcheck) {
      setStatus('success')
      setStatusMessage("Thank you for your message. We'll be in touch soon.")
      setValues(initialValues)
      return
    }

    if (!accessKey) {
      setStatus('error')
      setStatusMessage(
        'Form configuration is missing. Add VITE_WEB3FORMS_ACCESS_KEY to your local .env file and restart the dev server.',
      )
      return
    }

    setStatus('submitting')
    setStatusMessage('')

    const payload = {
      access_key: accessKey,
      subject: 'New project enquiry — Tuoll Digital',
      from_name: 'Tuoll Digital Website',
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim() || 'Not provided',
      service: values.service,
      budget: values.budget || 'Not specified',
      message: values.message.trim(),
      replyto: values.email.trim(),
      botcheck: '',
    }

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json().catch(() => null)

      if (response.ok && result?.success) {
        setStatus('success')
        setStatusMessage(
          result.message || "Thank you — your enquiry has been sent. We'll get back to you within 1-2 business days.",
        )
        setValues(initialValues)
        setErrors({})
        return
      }

      const errorMessage =
        (result && typeof result.message === 'string' && result.message) ||
        'Something went wrong while sending your message. Please try again.'

      setStatus('error')
      setStatusMessage(errorMessage)
    } catch {
      setStatus('error')
      setStatusMessage(
        'We could not send your message right now. Please check your connection and try again.',
      )
    }
  }

  const isSubmitting = status === 'submitting'

  return (
    <div className="rounded-2xl border border-ink-700/80 bg-ink-900/60 p-6 sm:p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-50">Tell us about your project</h2>
        <p className="mt-2 text-[15px] leading-7 text-slate-400">
          Share a few details and we&apos;ll get back to you with the next best step.
        </p>
      </div>

      {status === 'success' ? (
        <div
          className="mb-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <p className="font-medium text-emerald-200">Message sent successfully</p>
              <p className="mt-1 text-sm leading-6 text-emerald-100/80">{statusMessage}</p>
            </div>
          </div>
        </div>
      ) : null}

      {status === 'error' ? (
        <div
          className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4"
          role="alert"
          aria-live="assertive"
        >
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="mt-0.5 flex-shrink-0 text-red-400" aria-hidden="true" />
            <div>
              <p className="font-medium text-red-200">We couldn&apos;t send your message</p>
              <p className="mt-1 text-sm leading-6 text-red-100/80">{statusMessage}</p>
            </div>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot field: hidden from real users, catches basic bots */}
        <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="botcheck">Leave this field empty</label>
          <input
            id="botcheck"
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            checked={values.botcheck}
            onChange={handleChange}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="name" required error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={inputClassName(errors.name)}
              disabled={isSubmitting}
            />
          </Field>

          <Field label="Email address" htmlFor="email" required error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              placeholder="you@company.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputClassName(errors.email)}
              disabled={isSubmitting}
            />
          </Field>

          <Field label="Company / business name" htmlFor="company" hint="Optional">
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Your company name"
              value={values.company}
              onChange={handleChange}
              className={inputClassName(false)}
              disabled={isSubmitting}
            />
          </Field>

          <Field label="Service of interest" htmlFor="service" required error={errors.service}>
            <div className="relative">
              <select
                id="service"
                name="service"
                required
                value={values.service}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'service-error' : undefined}
                className={`${inputClassName(errors.service)} appearance-none pr-10`}
                disabled={isSubmitting}
              >
                <option value="">Select a service</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-500" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </span>
            </div>
          </Field>

          <div className="sm:col-span-2">
            <Field label="Project budget" htmlFor="budget" hint="Optional">
              <div className="relative">
                <select
                  id="budget"
                  name="budget"
                  value={values.budget}
                  onChange={handleChange}
                  className={`${inputClassName(false)} appearance-none pr-10`}
                  disabled={isSubmitting}
                >
                  <option value="">Select a range (optional)</option>
                  {budgetOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-500" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </span>
              </div>
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field label="Project details" htmlFor="message" required error={errors.message}>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="Tell us about your business, the challenge you're facing, and what you'd like to improve."
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${inputClassName(errors.message)} min-h-[160px] resize-y`}
                disabled={isSubmitting}
              />
            </Field>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-ink-700/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-slate-500">
            By submitting, you agree to be contacted about your enquiry. We&apos;ll never share your information.
          </p>
          <div className="flex items-center gap-3">
            {status === 'error' ? (
              <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                <RotateCcw size={14} aria-hidden="true" />
                You can try again
              </span>
            ) : null}
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting} className="min-w-[170px]">
              {isSubmitting ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  Send message
                  <Send size={16} aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {isSubmitting ? 'Sending your message.' : ''}
        </p>
      </form>
    </div>
  )
}
