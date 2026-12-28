import { useEffect, useRef } from 'react'

export default function MinimalAmbience() {
  const progressRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    let scrollRaf = null
    const updateProgress = () => {
      scrollRaf = null
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - doc.clientHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`
      }
    }

    const onScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    // Subtle warm blush cursor glow (desktop fine pointer devices only)
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches
    let moveRaf = null
    let nextX = -400
    let nextY = -400

    const paintGlow = () => {
      moveRaf = null
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${nextX - 140}px, ${nextY - 140}px, 0)`
      }
    }

    const onPointerMove = (e) => {
      nextX = e.clientX
      nextY = e.clientY
      if (glowRef.current && glowRef.current.style.opacity !== '1') {
        glowRef.current.style.opacity = '1'
      }
      if (moveRaf === null) {
        moveRaf = window.requestAnimationFrame(paintGlow)
      }
    }

    const onPointerLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = '0'
      }
    }

    if (isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('pointerleave', onPointerLeave)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (scrollRaf !== null) window.cancelAnimationFrame(scrollRaf)
      if (isFinePointer) {
        window.removeEventListener('pointermove', onPointerMove)
        document.removeEventListener('pointerleave', onPointerLeave)
      }
      if (moveRaf !== null) window.cancelAnimationFrame(moveRaf)
    }
  }, [])

  return (
    <>
      {/* Delicate 2px rose-to-cocoa scroll progress line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-rose via-blush to-cocoa"
          style={{ transform: 'scaleX(0)', willChange: 'transform' }}
        />
      </div>

      {/* Subtle warm blush halo following desktop cursor */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-20 hidden h-[280px] w-[280px] rounded-full opacity-0 transition-opacity duration-500 md:block"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 214, 220, 0.32) 0%, rgba(237, 190, 202, 0.12) 45%, rgba(255, 241, 228, 0) 72%)',
          transform: 'translate3d(-400px, -400px, 0)',
          willChange: 'transform, opacity',
        }}
      />
    </>
  )
}
