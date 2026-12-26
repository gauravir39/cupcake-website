import { useEffect, useState } from 'react'

export default function SplashIntro({ onComplete }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const exitDelay = prefersReduced ? 650 : 2750
    const removeDelay = exitDelay + 550

    const exitTimer = window.setTimeout(() => setExiting(true), exitDelay)
    const doneTimer = window.setTimeout(() => onComplete?.(), removeDelay)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  const handleSkip = () => {
    setExiting(true)
    window.setTimeout(() => onComplete?.(), 320)
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Welcome to The Little Whisk"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-cream px-6 transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle boutique blush curtain glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,214,220,0.6)_0%,rgba(255,241,228,0)_60%)] splash-halo-breathe"
      />

      {/* Minimal split-curtain reveal accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-blush/35 splash-curtain-left"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-blush/35 splash-curtain-right"
      />

      {/* Centered Mascot Stage */}
      <div className="relative z-10 flex w-full max-w-[450px] flex-col items-center">
        <div className="relative w-full aspect-[748/534]">
          {/* Cupcake peeks up joyfully from behind the cloud rim */}
          <div className="absolute inset-0 z-10 splash-cupcake-peek">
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

              <g transform="translate(476 196)">
                <path
                  className="splash-sparkle-pop"
                  d="M 0 -10 Q 1 -1 10 0 Q 1 1 0 10 Q -1 1 -10 0 Q -1 -1 0 -10 Z"
                  fill="#D98B9D"
                />
              </g>
            </svg>

            {/* Whisk raises cleanly near the cupcake's forehead like a chef */}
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

          {/* Anchored cloud banner */}
          <img
            src="/images/splash-cloud.png"
            alt="The Little Whisk"
            draggable={false}
            className="relative z-20 h-full w-full object-contain select-none splash-cloud-enter"
          />
        </div>

        <p className="splash-tagline-fade mt-3 font-serif text-lg italic tracking-wide text-cocoa sm:text-xl">
          A little whisk of happiness.
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-7 right-7 z-30 inline-flex min-h-[38px] items-center rounded-full border border-cocoa/20 bg-white/85 px-4 text-xs font-semibold text-cocoa/80 backdrop-blur-sm transition-colors hover:border-rose hover:bg-blush/50 hover:text-cocoa cursor-pointer"
      >
        Skip
      </button>
    </div>
  )
}
