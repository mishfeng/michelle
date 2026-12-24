export function todayUTC() {
  return isoDate(new Date())
}

export function isoDate(date) {
  return date.toISOString().slice(0, 10)
}

export function epochDay(dateStr) {
  // Bare YYYY-MM-DD parses as UTC midnight per the Date spec, so this is exact.
  return Math.floor(Date.parse(dateStr) / 86400000)
}

export function lastNDays(n) {
  const dates = []
  const today = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setUTCDate(d.getUTCDate() - i)
    dates.push(isoDate(d))
  }
  return dates
}

function allDaysBetween(startDateStr, endDateStr) {
  const dates = []
  const cursor = new Date(startDateStr)
  const end = new Date(endDateStr)
  while (cursor <= end) {
    dates.push(isoDate(cursor))
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }
  return dates
}

export async function getDateRange(range, redis) {
  if (range === '7d') return lastNDays(7)
  if (range === '30d') return lastNDays(30)
  if (range === '90d') return lastNDays(90)
  if (range === 'all') {
    const earliest = await redis.zrange('known_dates', 0, 0)
    if (!earliest || earliest.length === 0) return [todayUTC()]
    return allDaysBetween(earliest[0], todayUTC())
  }
  return lastNDays(7)
}
