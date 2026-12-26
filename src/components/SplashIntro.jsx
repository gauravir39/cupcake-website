import { useEffect, useState } from 'react'

export default function SplashIntro({ onComplete }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const exitDelay = prefersReduced ? 700 : 2950
    const removeDelay = exitDelay + 500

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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream px-6 transition-opacity duration-500 ease-out ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Soft warm blush ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,214,220,0.55)_0%,rgba(255,241,228,0)_62%)]"
      />

      <div className="relative flex w-full max-w-[460px] flex-col items-center">
        {/* Layered Mascot Stage (748x534 exact aspect ratio) */}
        <div className="relative w-full aspect-[748/534]">
          {/* Layer 1 (behind cloud rim): Revolving Cupcake + Exact Wink Overlay + Chef Whisk */}
          <div className="absolute inset-0 z-10 splash-cupcake-revolve">
            <img
              src="/images/splash-cupcake.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain select-none"
              draggable={false}
            />

            {/* Pixel-aligned SVG wink overlay over the cupcake's right eye */}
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

            {/* Whisk raises smoothly to rest near the cupcake's forehead like a chef */}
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

          {/* Layer 2 (foreground): Anchored "The Little Whisk" cloud banner */}
          <img
            src="/images/splash-cloud.png"
            alt="The Little Whisk"
            draggable={false}
            className="relative z-20 h-full w-full object-contain select-none splash-cloud-enter"
          />
        </div>

        <p className="splash-tagline-fade mt-2 font-serif text-lg font-medium tracking-wide text-cocoa sm:text-xl">
          A little whisk of happiness.
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-7 right-7 inline-flex min-h-[38px] items-center rounded-full border border-cocoa/20 bg-white/80 px-4 text-xs font-semibold text-cocoa/80 backdrop-blur-sm transition-colors hover:border-rose hover:bg-blush/50 hover:text-cocoa cursor-pointer"
      >
        Skip
      </button>
    </div>
  )
}
