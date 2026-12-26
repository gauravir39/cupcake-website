import { useEffect, useState } from 'react'

const CONFETTI_SPRINKLES = [
  { x: '-145px', y: '-125px', r: '-32deg', color: '#EDBECA', w: 14, h: 6 },
  { x: '155px', y: '-118px', r: '42deg', color: '#FFD6DC', w: 13, h: 5 },
  { x: '-185px', y: '-35px', r: '18deg', color: '#6B4A3A', w: 12, h: 5 },
  { x: '188px', y: '-25px', r: '-24deg', color: '#D98B9D', w: 14, h: 6 },
  { x: '-110px', y: '-165px', r: '65deg', color: '#6B4A3A', w: 11, h: 5 },
  { x: '112px', y: '-168px', r: '-55deg', color: '#EDBECA', w: 13, h: 5 },
  { x: '-55px', y: '-185px', r: '28deg', color: '#FFD6DC', w: 12, h: 5 },
  { x: '62px', y: '-182px', r: '-18deg', color: '#C98A63', w: 11, h: 5 },
  { x: '-165px', y: '35px', r: '-48deg', color: '#D98B9D', w: 12, h: 5 },
  { x: '168px', y: '40px', r: '52deg', color: '#6B4A3A', w: 11, h: 5 },
]

export default function SplashIntro({ onComplete }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const exitDelay = prefersReduced ? 700 : 3200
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
        exiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Soft warm blush ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,214,220,0.65)_0%,rgba(237,190,202,0.18)_34%,rgba(255,241,228,0)_68%)]"
      />

      {/* Delicate dashed solar-system orbit ring matching the cupcake's path */}
      <svg
        viewBox="0 0 1000 620"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full splash-orbit-ring"
      >
        <ellipse
          cx="500"
          cy="310"
          rx="435"
          ry="242"
          fill="none"
          stroke="#D98B9D"
          strokeOpacity="0.45"
          strokeWidth="2.2"
          strokeDasharray="10 14"
        />
      </svg>

      {/* Main Mascot Stage */}
      <div className="relative flex w-full max-w-[460px] flex-col items-center">
        {/* Joyful sprinkle confetti burst triggered right as the cupcake lands */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[38%] z-0 h-0 w-0"
        >
          {CONFETTI_SPRINKLES.map((s, idx) => (
            <span
              key={idx}
              className="splash-sprinkle block rounded-full"
              style={{
                '--tx': s.x,
                '--ty': s.y,
                '--rot': s.r,
                width: `${s.w}px`,
                height: `${s.h}px`,
                backgroundColor: s.color,
              }}
            />
          ))}
        </div>

        {/* Layered Mascot Stage (748x534 exact aspect ratio) */}
        <div className="relative w-full aspect-[748/534]">
          {/* Layer 1: Orbiting Cupcake + Pixel-Aligned Wink + Chef Whisk */}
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

              {/* Sparkle pop right beside the winking eye */}
              <g transform="translate(476 196)">
                <path
                  className="splash-sparkle-pop"
                  d="M 0 -10 Q 1 -1 10 0 Q 1 1 0 10 Q -1 1 -10 0 Q -1 -1 0 -10 Z"
                  fill="#D98B9D"
                />
              </g>

              {/* Secondary tiny twinkle near the cherry */}
              <g transform="translate(342 74)">
                <path
                  className="splash-sparkle-pop-delay"
                  d="M 0 -8 Q 1 -1 8 0 Q 1 1 0 8 Q -1 1 -8 0 Q -1 -1 0 -8 Z"
                  fill="#EDBECA"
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

          {/* Layer 2 (foreground): Cloud banner with cushioned landing squish */}
          <img
            src="/images/splash-cloud.png"
            alt="The Little Whisk"
            draggable={false}
            className="relative z-20 h-full w-full object-contain select-none splash-cloud-enter"
          />
        </div>

        {/* Tagline & thin blush progress accent */}
        <p className="splash-tagline-fade mt-2 font-serif text-lg font-medium tracking-wide text-cocoa sm:text-xl">
          A little whisk of happiness.
        </p>
        <div
          aria-hidden="true"
          className="mt-4 h-[3px] w-36 overflow-hidden rounded-full bg-blush/70"
        >
          <div className="splash-progress-fill h-full rounded-full bg-cocoa" />
        </div>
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
