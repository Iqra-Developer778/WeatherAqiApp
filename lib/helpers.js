// Temperature ko C ya F mein dikhata hai
export function formatTemp(celsius, unit = 'C') {
  if (celsius === null || celsius === undefined) return '--'
  const value = unit === 'F' ? celsius * 9 / 5 + 32 : celsius
  return `${Math.round(value)}°`
}

export function dayName(dateStr, index) {
  if (index === 0) return 'Today'
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short' })
}