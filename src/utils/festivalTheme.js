export const FESTIVAL_EFFECTS = {
  christmas: {
    id: 'christmas',
    label: 'Christmas Snow & Crystals',
    description: 'Soft snowflakes and delicate ice crystals gently drifting down.',
  },
  newyear: {
    id: 'newyear',
    label: 'New Year Sparkles & Confetti',
    description: 'Warm golden, dusty-rose, and cream shimmer sparkles with gentle confetti ribbons.',
  },
  valentine: {
    id: 'valentine',
    label: "Valentine's Floating Hearts",
    description: 'Delicate blush and dusty-rose hearts softly floating across the screen.',
  },
  spring: {
    id: 'spring',
    label: 'Spring & Holi Pastel Petals',
    description: 'Light pastel pink, cream, and rose petals drifting softly.',
  },
  diwali: {
    id: 'diwali',
    label: 'Diwali Golden Shimmer',
    description: 'Warm amber-gold twinkling lights floating gently upward and downward.',
  },
}

export function getActiveFestival(date = new Date(), overrideKey = null) {
  if (overrideKey) {
    const clean = String(overrideKey).trim().toLowerCase()
    if (clean === 'none' || clean === 'off') return null
    if (FESTIVAL_EFFECTS[clean]) return FESTIVAL_EFFECTS[clean]
  }

  const month = date.getMonth() + 1 // 1..12
  const day = date.getDate() // 1..31

  // Christmas: Dec 18 – Dec 26
  if (month === 12 && day >= 18 && day <= 26) {
    return FESTIVAL_EFFECTS.christmas
  }

  // New Year: Dec 27 – Jan 05
  if ((month === 12 && day >= 27) || (month === 1 && day <= 5)) {
    return FESTIVAL_EFFECTS.newyear
  }

  // Valentine's Week: Feb 07 – Feb 15
  if (month === 2 && day >= 7 && day <= 15) {
    return FESTIVAL_EFFECTS.valentine
  }

  // Holi / Spring: Mar 01 – Mar 25
  if (month === 3 && day >= 1 && day <= 25) {
    return FESTIVAL_EFFECTS.spring
  }

  // Diwali window: Oct 18 – Nov 12
  if ((month === 10 && day >= 18) || (month === 11 && day <= 12)) {
    return FESTIVAL_EFFECTS.diwali
  }

  return null
}
