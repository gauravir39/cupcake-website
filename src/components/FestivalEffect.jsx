import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { getActiveFestival } from '../utils/festivalTheme'

// Balanced, airy particle layout so food photography stays crisp and unobstructed
const PARTICLES = Array.from({ length: 20 }, (_, i) => {
  const left = ((i * 39 + 7) % 92) + 4
  const delay = ((i * 1.45) % 10).toFixed(2)
  const duration = (9.5 + (i % 6) * 1.5).toFixed(2)
  const size = 11 + (i % 4) * 3.5
  const drift = (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 12)
  return { id: i, left, delay, duration, size, drift }
})

const NEWYEAR_COLORS = ['#D9A66C', '#EDBECA', '#E6B8A2', '#C98A63', '#F5CFD6']
const SPRING_COLORS = ['#FFD6DC', '#EDBECA', '#FBE3C8', '#E7B4C4', '#F4D8B8']

function HeartGlyph({ isWhite, size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isWhite ? '#FFFFFF' : '#C84B5D'}
      stroke={isWhite ? '#EDBECA' : 'none'}
      strokeWidth={isWhite ? '1.3' : '0'}
      aria-hidden="true"
      style={{
        filter: isWhite
          ? 'drop-shadow(0 2px 6px rgba(107, 74, 58, 0.22))'
          : 'drop-shadow(0 2px 6px rgba(184, 59, 78, 0.25))',
      }}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

export default function FestivalEffect() {
  const { search } = useLocation()

  // Show soft white & red hearts by default; allow ?festival=<name|none> preview override
  const festival = useMemo(() => {
    const params = new URLSearchParams(search)
    const override = params.get('festival')
    return getActiveFestival(new Date(), override || 'valentine')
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

        if (festival.id === 'valentine') {
          const isWhite = p.id % 2 === 0
          return (
            <span
              key={p.id}
              className="festival-particle festival-confetti select-none"
              style={{
                ...baseStyle,
                opacity: isWhite ? 0.9 : 0.72,
              }}
            >
              <HeartGlyph isWhite={isWhite} size={p.size} />
            </span>
          )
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
