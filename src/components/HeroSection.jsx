import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function HeroSection({
  videoSrc = '/videos/hero-bakery.mp4',
  posterSrc = '/images/hero-poster.jpg',
  heading = 'A little whisk of happiness.',
  tagline = 'Happiness in every bite.',
  orderTo = '/products',
}) {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const videoEl = videoRef.current
    if (!videoEl) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPlayback = () => {
      if (mq.matches) {
        videoEl.pause()
      } else {
        videoEl.muted = true
        const playPromise = videoEl.play()
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {})
        }
      }
    }

    syncPlayback()
    mq.addEventListener('change', syncPlayback)
    return () => mq.removeEventListener('change', syncPlayback)
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="The Little Whisk hero"
      className="relative flex w-full items-center justify-center overflow-hidden bg-cocoa min-h-[380px] aspect-[10/9] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(82vh,780px)]"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
      />

      {/* Minimal localized scrim strictly under left-aligned hero typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left_center,rgba(107,74,58,0.78)_0%,rgba(107,74,58,0.44)_48%,transparent_76%)]"
      />

      {/* Left-aligned Hero Editorial Copy & CTAs */}
      <div className="relative z-10 w-full px-5 py-8 sm:px-8 lg:px-10">
        <div className="max-w-2xl text-left">
          <h1 className="font-serif text-[32px] font-semibold leading-[1.05] tracking-[-0.025em] text-cream drop-shadow-[0_4px_18px_rgba(74,47,34,0.75)] sm:text-6xl lg:text-[68px]">
            {heading}
          </h1>

          <p className="mt-3 font-sans text-lg font-semibold text-blush drop-shadow-[0_2px_12px_rgba(74,47,34,0.78)] sm:mt-4 sm:text-2xl">
            {tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-start gap-3.5 sm:mt-7">
            <Link
              to={orderTo}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cream px-7 text-sm font-semibold text-cocoa shadow-[0_6px_20px_rgba(74,47,34,0.35)] transition-colors duration-200 hover:bg-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose sm:h-[52px] sm:px-8 sm:text-base"
            >
              <span>Order Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/shop"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-cream bg-cocoa/45 px-7 text-sm font-semibold text-cream shadow-[0_6px_20px_rgba(74,47,34,0.28)] backdrop-blur-[2px] transition-colors duration-200 hover:border-rose hover:bg-cocoa/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose sm:h-[52px] sm:px-8 sm:text-base"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
