import { describe, it, expect, vi } from 'vitest'
import { aggregate, topN } from './aggregate.js'

describe('topN', () => {
  it('skips zunionstore for a single-day range', async () => {
    const redis = {
      zrange: vi.fn(async () => [['/a', 3], ['/b', 1]].flat()),
      zunionstore: vi.fn(),
      expire: vi.fn(),
    }
    await topN(redis, 'pages', ['2026-01-01'])
    expect(redis.zunionstore).not.toHaveBeenCalled()
    expect(redis.zrange).toHaveBeenCalledWith('pages:2026-01-01', 0, 9, { rev: true, withScores: true })
  })

  it('calls zunionstore into a uniquely-named tmp key and sets a 60s expire for a multi-day range', async () => {
    const redis = {
      zrange: vi.fn(async () => []),
      zunionstore: vi.fn(async () => {}),
      expire: vi.fn(async () => {}),
    }
    await topN(redis, 'pages', ['2026-01-01', '2026-01-02'])
    expect(redis.zunionstore).toHaveBeenCalledTimes(1)
    const [tmpKey, numKeys, keys] = redis.zunionstore.mock.calls[0]
    expect(tmpKey).toMatch(/^tmp:pages:/)
    expect(numKeys).toBe(2)
    expect(keys).toEqual(['pages:2026-01-01', 'pages:2026-01-02'])
    expect(redis.expire).toHaveBeenCalledWith(tmpKey, 60)
  })

  it('returns at most n entries sorted by score descending (as given by zrange rev)', async () => {
    const redis = {
      zrange: vi.fn(async () => ['/a', 5, '/b', 3]),
      zunionstore: vi.fn(),
      expire: vi.fn(),
    }
    const result = await topN(redis, 'pages', ['2026-01-01'], 2)
    expect(result).toEqual([
      { member: '/a', score: 5 },
      { member: '/b', score: 3 },
    ])
  })
})

describe('aggregate', () => {
  it('calls pfcount with one visitors:{date} key per date', async () => {
    const redis = {
      pfcount: vi.fn(async () => 42),
      mget: vi.fn(async () => [1, 2]),
      zrange: vi.fn(async () => []),
      zunionstore: vi.fn(),
      expire: vi.fn(),
    }
    await aggregate(redis, ['2026-01-01', '2026-01-02'])
    const visitorCall = redis.pfcount.mock.calls.find((c) => c[0].startsWith('visitors:'))
    expect(visitorCall).toEqual(['visitors:2026-01-01', 'visitors:2026-01-02'])
  })

  it('calls mget with one pageviews:{date} key per date and sums, treating null as 0', async () => {
    const redis = {
      pfcount: vi.fn(async () => 0),
      mget: vi.fn(async () => [5, null]),
      zrange: vi.fn(async () => []),
      zunionstore: vi.fn(),
      expire: vi.fn(),
    }
    const result = await aggregate(redis, ['2026-01-01', '2026-01-02'])
    expect(result.pageviews).toBe(5)
  })

  it('includes topCountries in the result', async () => {
    const redis = {
      pfcount: vi.fn(async () => 0),
      mget: vi.fn(async () => []),
      zrange: vi.fn(async (key) => (key === 'countries:2026-01-01' ? ['US', 3] : [])),
      zunionstore: vi.fn(),
      expire: vi.fn(),
    }
    const result = await aggregate(redis, ['2026-01-01'])
    expect(result.topCountries).toEqual([{ member: 'US', score: 3 }])
  })
})
