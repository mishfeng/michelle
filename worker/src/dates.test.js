import { describe, it, expect, vi } from 'vitest'
import { lastNDays, epochDay, getDateRange, todayUTC } from './dates.js'

describe('lastNDays', () => {
  it('returns 7 consecutive dates ending today, oldest-first', () => {
    const dates = lastNDays(7)
    expect(dates).toHaveLength(7)
    expect(dates[6]).toBe(todayUTC())
    for (let i = 1; i < dates.length; i++) {
      const prev = new Date(dates[i - 1])
      const curr = new Date(dates[i])
      expect((curr - prev) / 86400000).toBe(1)
    }
  })
})

describe('epochDay', () => {
  it('converts a date string to the expected integer', () => {
    expect(epochDay('1970-01-01')).toBe(0)
    expect(epochDay('1970-01-02')).toBe(1)
  })
})

describe('getDateRange', () => {
  it('"all" queries known_dates and builds the earliest-to-today list', async () => {
    const redis = { zrange: vi.fn(async () => ['2026-01-01']) }
    const dates = await getDateRange('all', redis)
    expect(dates[0]).toBe('2026-01-01')
    expect(dates[dates.length - 1]).toBe(todayUTC())
  })

  it('"all" returns just today when known_dates is empty', async () => {
    const redis = { zrange: vi.fn(async () => []) }
    const dates = await getDateRange('all', redis)
    expect(dates).toEqual([todayUTC()])
  })
})
