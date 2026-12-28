import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { getActiveFestival } from '../utils/festivalTheme'

// Deterministic gentle particle positions so renders stay stable and smooth
const PARTICLES = Array.from({ length: 22 }, (_, i) => {
  const left = ((i * 37 + 11) % 94) + 3
  const delay = ((i * 1.3) % 9).toFixed(2)
  const duration = (8.5 + (i % 6) * 1.4).toFixed(2)
  const size = 10 + (i % 4) * 4
  const drift = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10)
  return { id: i, left, delay, duration, size, drift }
})

const NEWYEAR_COLORS = ['#D9A66C', '#EDBECA', '#E6B8A2', '#C98A63', '#F5CFD6']
const SPRING_COLORS = ['#FFD6DC', '#EDBECA', '#FBE3C8', '#E7B4C4', '#F4D8B8']

export default function FestivalEffect() {
  const { search } = useLocation()

  const festival = useMemo(() => {
    const params = new URLSearchParams(search)
    const override = params.get('festival')
    return getActiveFestival(new Date(), override)
  }, [search])

  if (!festival) return null

  return (
    <div
      aria-hidden="true"
      data-festival={festival.id}
      className="festival-overlay pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {PARTICLES.map((p) => {
        const baseStyle = {
          left: `${p.left}%`,
          '--drift-x': `${p.drift}px`,
          animationDuration: `${p.duration}s`,
          animationDelay: `-${p.delay}s`,
        }

        if (festival.id === 'christmas') {
          const glyph = p.id % 3 === 0 ? '❄' : p.id % 3 === 1 ? '✦' : '•'
          return (
            <span
              key={p.id}
              className="festival-particle festival-fall select-none"
              style={{
                ...baseStyle,
                fontSize: `${p.size}px`,
                color: p.id % 2 === 0 ? '#FFFFFF' : '#E7F1FA',
                textShadow: '0 1px 4px rgba(107, 74, 58, 0.25)',
                opacity: 0.85,
              }}
            >
              {glyph}
            </span>
          )
        }

        if (festival.id === 'newyear') {
          const isRibbon = p.id % 3 === 0
          const color = NEWYEAR_COLORS[p.id % NEWYEAR_COLORS.length]
          return isRibbon ? (
            <span
              key={p.id}
              className="festival-particle festival-confetti rounded-full"
              style={{
                ...baseStyle,
                width: '5px',
                height: '13px',
                backgroundColor: color,
                opacity: 0.72,
              }}
            />
          ) : (
            <span
              key={p.id}
              className="festival-particle festival-fall select-none"
              style={{
                ...baseStyle,
                fontSize: `${p.size}px`,
                color,
                opacity: 0.8,
                textShadow: '0 0 6px rgba(217, 166, 108, 0.35)',
              }}
            >
              {p.id % 2 === 0 ? '✦' : '✧'}
            </span>
          )
        }

        if (festival.id === 'valentine') {
          return (
            <span
              key={p.id}
              className="festival-particle festival-fall select-none"
              style={{
                ...baseStyle,
                fontSize: `${p.size}px`,
                color: p.id % 2 === 0 ? '#E89AB0' : '#EDBECA',
                opacity: 0.65,
              }}
            >
              ♥
            </span>
          )
        }

        if (festival.id === 'spring') {
          return (
            <span
              key={p.id}
              className="festival-particle festival-confetti rounded-full"
              style={{
                ...baseStyle,
                width: `${Math.max(8, p.size - 2)}px`,
                height: `${Math.max(5, Math.round(p.size * 0.55))}px`,
                backgroundColor: SPRING_COLORS[p.id % SPRING_COLORS.length],
                borderRadius: '60% 40% 60% 40%',
                opacity: 0.75,
              }}
            />
          )
        }

        // Diwali golden shimmer
        return (
          <span
            key={p.id}
            className="festival-particle festival-twinkle select-none"
            style={{
              ...baseStyle,
              top: `${(p.id * 19 + 7) % 88}%`,
              fontSize: `${p.size}px`,
              color: p.id % 2 === 0 ? '#E3B05C' : '#F4CE84',
              textShadow: '0 0 10px rgba(227, 176, 92, 0.55)',
            }}
          >
            ✦
          </span>
        )
      })}
    </div>
  )
}
