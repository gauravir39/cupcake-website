import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function AdminSectionPlaceholder({ title, description }) {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-3xl border border-cocoa/12 bg-white p-8 sm:p-12 text-center shadow-[var(--shadow-bakery-soft)]">
        <span className="inline-block rounded-full bg-blush px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-cocoa">
          Coming Next
        </span>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-cocoa">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-cocoa-muted">
          {description}
        </p>
        <p className="mt-4 inline-block rounded-xl bg-cream px-4 py-2 text-xs font-medium text-cocoa-muted">
          This section is not implemented yet in this step.
        </p>
        <div className="mt-7">
          <Link
            to="/admin"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-cocoa px-6 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Overview</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
