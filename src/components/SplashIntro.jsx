import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function SplashIntro({ onComplete }) {
  const [exiting, setExiting] = useState(false)
  const [hop, setHop] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const exitDelay = prefersReduced ? 700 : 3250
    const removeDelay = exitDelay + 550

    const exitTimer = window.setTimeout(() => setExiting(true), exitDelay)
    const doneTimer = window.setTimeout(() => onComplete?.(), removeDelay)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  const handleEnter = () => {
    if (exiting) return
    setExiting(true)
    window.setTimeout(() => onComplete?.(), 420)
  }

  const handlePlayfulTap = () => {
    setHop(false)
    window.requestAnimationFrame(() => setHop(true))
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Welcome to The Little Whisk"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-cocoa px-6 transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 scale-[1.04] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Expanding Vanilla Cream circle reveal (feels like opening a bakery gift box) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cream splash-iris-open"
      />

      {/* Soft blush warmth inside the cream studio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,214,220,0.68)_0%,rgba(237,190,202,0.16)_36%,rgba(255,241,228,0)_66%)] splash-halo-breathe"
      />

      {/* Centered Mascot Stage */}
      <div className="relative z-10 flex w-full max-w-[450px] flex-col items-center">
        {/* Expanding rose sparkle ring that blooms right when the cupcake winks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[34%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-rose/80 splash-wink-ring"
        />

        <button
          type="button"
          onClick={handlePlayfulTap}
          aria-label="Tap The Little Whisk mascot"
          className={`relative w-full aspect-[748/534] cursor-pointer focus:outline-none ${
            hop ? 'splash-tap-bounce' : ''
          }`}
          style={{ filter: 'drop-shadow(0 18px 28px rgba(107, 74, 58, 0.14))' }}
        >
          {/* Cupcake with squash-and-stretch hop, cheek peek, whisk salute & wink */}
          <div className="absolute inset-0 z-10 splash-cupcake-bounce">
            <img
              src="/images/splash-cupcake.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain select-none"
              draggable={false}
            />

            {/* Pixel-aligned wink overlay */}
            <svg
              viewBox="0 0 748 534"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <radialGradient id="frostingPatch" cx="50%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#f8e8cf" />
                  <stop offset="80%" stopColor="#f6e2c5" />
                  <stop offset="100%" stopColor="#f6e2c5" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g className="splash-wink-overlay">
                <ellipse cx="443" cy="211" rx="22" ry="15" fill="url(#frostingPatch)" />
                <path
                  d="M 429 211 Q 443 217 456 209"
                  fill="none"
                  stroke="#432113"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 455 209 L 461 205"
                  fill="none"
                  stroke="#432113"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
              </g>

              {/* Sparkle beside the winking eye */}
              <g transform="translate(476 196)">
                <path
                  className="splash-sparkle-pop"
                  d="M 0 -12 Q 1.5 -1.5 12 0 Q 1.5 1.5 0 12 Q -1.5 1.5 -12 0 Q -1.5 -1.5 0 -12 Z"
                  fill="#D98B9D"
                />
              </g>
            </svg>

            {/* Whisk salutes smoothly near the cupcake's forehead like a chef */}
            <img
              src="/images/splash-whisk.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute select-none splash-whisk-chef"
              style={{
                left: '67.9%',
                top: '9%',
                width: '11.76%',
                height: '39.89%',
                transformOrigin: '50% 82%',
              }}
            />
          </div>

          {/* Foreground "The Little Whisk" cloud banner */}
          <img
            src="/images/splash-cloud.png"
            alt="The Little Whisk"
            draggable={false}
            className="relative z-20 h-full w-full object-contain select-none splash-cloud-enter"
          />
        </button>

        <p className="splash-tagline-fade mt-2 font-serif text-lg italic tracking-wide text-cocoa sm:text-xl">
          A little whisk of happiness.
        </p>

        <button
          type="button"
          onClick={handleEnter}
          className="splash-enter-btn mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-cocoa px-7 text-sm font-semibold text-cream shadow-[var(--shadow-bakery)] transition-all hover:bg-cocoa-deep hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Enter Bakery</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
