// Static restaurant info. Adjust to the real Zeynos Kebab details.

export const RESTAURANT = {
  name: 'Zeynos Kebab',
  city: 'Herlev',
  phone: '+45 00 00 00 00', // TODO: set the real phone number
  address: 'Herlev', // TODO: set the real street address
}

// Opening hours per weekday (0 = Sunday ... 6 = Saturday).
// TODO: replace with the real opening hours.
export const OPENING_HOURS = {
  0: '12:00 – 22:00', // Søndag
  1: '11:00 – 22:00', // Mandag
  2: '11:00 – 22:00', // Tirsdag
  3: '11:00 – 22:00', // Onsdag
  4: '11:00 – 22:00', // Torsdag
  5: '11:00 – 23:00', // Fredag
  6: '12:00 – 23:00', // Lørdag
}

const DAY_NAMES = ['Søndag', 'Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag']

export function formatHours() {
  const lines = [`<b>${RESTAURANT.name} — Åbningstider</b>`, '']
  // Show Monday-first for a Danish audience.
  for (const day of [1, 2, 3, 4, 5, 6, 0]) {
    lines.push(`${DAY_NAMES[day]}: ${OPENING_HOURS[day]}`)
  }
  lines.push('')
  lines.push(`📍 ${RESTAURANT.address}`)
  lines.push(`📞 ${RESTAURANT.phone}`)
  return lines.join('\n')
}
