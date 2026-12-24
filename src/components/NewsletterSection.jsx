import { useState } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = email.trim()

    if (!trimmed) {
      setError('Please enter your email address.')
      setSubmittedEmail('')
      return
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address.')
      setSubmittedEmail('')
      return
    }

    // Demo mode only — no backend subscription request is made yet.
    setError('')
    setSubmittedEmail(trimmed)
    setEmail('')
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-cream py-16 lg:py-20"
    >
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <div className="rounded-3xl border border-rose/60 bg-blush/35 px-6 py-10 sm:px-10 sm:py-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cocoa">
            Newsletter
          </p>
          <h2
            id="newsletter-heading"
            className="mt-2.5 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
          >
            Stay in the loop
          </h2>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-cocoa/85 sm:text-base">
            Receive quiet notes about seasonal menus and new ready-made treats
            from The Little Whisk.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-7 max-w-md"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                  if (submittedEmail) setSubmittedEmail('')
                }}
                placeholder="Enter your email address"
                aria-invalid={Boolean(error)}
                aria-describedby={
                  error
                    ? 'newsletter-error'
                    : submittedEmail
                      ? 'newsletter-success'
                      : undefined
                }
                className={`h-12 flex-1 rounded-full border bg-white px-5 text-sm text-cocoa placeholder:text-cocoa-muted focus:outline-none focus:ring-2 focus:ring-rose/70 ${
                  error
                    ? 'border-berry-error'
                    : 'border-cocoa/20 focus:border-cocoa'
                }`}
              />
              <button
                type="submit"
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-cocoa px-7 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep cursor-pointer"
              >
                Subscribe
              </button>
            </div>

            {error && (
              <p
                id="newsletter-error"
                role="alert"
                className="mt-2.5 text-left text-xs font-medium text-berry-error sm:pl-4"
              >
                {error}
              </p>
            )}

            {submittedEmail && (
              <p
                id="newsletter-success"
                role="status"
                className="mt-3 text-xs font-medium text-cocoa"
              >
                Thank you for subscribing with {submittedEmail} (demo mode
                preview — no email has been sent or stored).
              </p>
            )}
          </form>

          <p className="mt-4 text-[11px] text-cocoa/75">
            Demo mode only. Subscriptions are not persisted until backend
            integration.
          </p>
        </div>
      </div>
    </section>
  )
}
