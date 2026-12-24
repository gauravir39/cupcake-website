import { Link } from 'react-router-dom'

export default function Wordmark({ variant = 'dark', size = 'md', to = '/' }) {
  const colorClass = variant === 'light' ? 'text-cream' : 'text-cocoa'
  const sizeClass =
    size === 'lg'
      ? 'text-3xl sm:text-4xl'
      : size === 'sm'
        ? 'text-xl'
        : 'text-2xl sm:text-[26px]'

  const content = (
    <span
      className={`font-serif font-semibold lowercase tracking-[-0.025em] leading-none select-none ${colorClass} ${sizeClass}`}
    >
      little whisk.
    </span>
  )

  if (!to) return content

  return (
    <Link
      to={to}
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose rounded-md"
      aria-label="The Little Whisk home"
    >
      {content}
    </Link>
  )
}
