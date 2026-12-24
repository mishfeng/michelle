import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('./redis.js', () => ({ getRedisClient: vi.fn() }))

import { getRedisClient } from './redis.js'
import { handleCollect } from './collect.js'

const validPageview = {
  type: 'pageview',
  visitor_id: '11111111-1111-4111-8111-111111111111',
  session_id: '22222222-2222-4222-8222-222222222222',
  path: '/about/',
  referrer: 'https://example.com/some/page',
  device_type: 'desktop',
  viewport_width: 1440,
  viewport_height: 900,
  browser: 'Chrome',
  os: 'macOS',
}

const validEvent = {
  ...validPageview,
  type: 'event',
  event_name: 'outbound_click',
}

function makeFakeRedis() {
  const calls = []
  const pipeline = {
    pfadd: (...args) => (calls.push(['pfadd', ...args]), pipeline),
    incr: (...args) => (calls.push(['incr', ...args]), pipeline),
    zincrby: (...args) => (calls.push(['zincrby', ...args]), pipeline),
    zadd: (...args) => (calls.push(['zadd', ...args]), pipeline),
    exec: async () => [],
  }
  return { redis: { pipeline: () => pipeline }, calls }
}

function request(body, headers = {}, cf) {
  const req = new Request('https://example.com/collect', {
    method: 'POST',
    headers: { 'User-Agent': 'Mozilla/5.0 Chrome/120.0.0.0', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
  if (cf) req.cf = cf
  return req
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('handleCollect', () => {
  it('returns 204 and calls no Redis methods for a bot UA', async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    const res = await handleCollect(request(validPageview, { 'User-Agent': 'Googlebot' }), {})
    expect(res.status).toBe(204)
    expect(calls).toHaveLength(0)
  })

  it('returns 400 for invalid JSON', async () => {
    const res = await handleCollect(request('{not json'), {})
    expect(res.status).toBe(400)
  })

  it('returns 413 for an oversized body', async () => {
    const res = await handleCollect(request('a'.repeat(10001)), {})
    expect(res.status).toBe(413)
  })

  it('returns 400 for a payload failing validation', async () => {
    const res = await handleCollect(request({ type: 'bogus' }), {})
    expect(res.status).toBe(400)
  })

  it('calls pfadd on visitors:{today} and sessions:{today} for a valid pageview', async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    await handleCollect(request(validPageview), {})
    const pfaddKeys = calls.filter((c) => c[0] === 'pfadd').map((c) => c[1])
    expect(pfaddKeys.some((k) => k.startsWith('visitors:'))).toBe(true)
    expect(pfaddKeys.some((k) => k.startsWith('sessions:'))).toBe(true)
  })

  it('calls incr on pageviews:{today} and zincrby on pages:{today} for a valid pageview', async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    await handleCollect(request(validPageview), {})
    expect(calls.some((c) => c[0] === 'incr' && c[1].startsWith('pageviews:'))).toBe(true)
    expect(calls.some((c) => c[0] === 'zincrby' && c[1].startsWith('pages:') && c[3] === '/about/')).toBe(true)
  })

  it("calls zincrby on referrers:{today} with the referrer's hostname, not the full URL", async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    await handleCollect(request(validPageview), {})
    const referrerCall = calls.find((c) => c[0] === 'zincrby' && c[1].startsWith('referrers:'))
    expect(referrerCall[3]).toBe('example.com')
  })

  it("calls zincrby on countries:{today} with request.cf.country", async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    await handleCollect(request(validPageview, {}, { country: 'US' }), {})
    const countryCall = calls.find((c) => c[0] === 'zincrby' && c[1].startsWith('countries:'))
    expect(countryCall[3]).toBe('US')
  })

  it("defaults the country bucket to 'unknown' when request.cf is absent (e.g. local dev)", async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    await handleCollect(request(validPageview), {})
    const countryCall = calls.find((c) => c[0] === 'zincrby' && c[1].startsWith('countries:'))
    expect(countryCall[3]).toBe('unknown')
  })

  it("defaults the referrer bucket to 'direct' when referrer is absent", async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    await handleCollect(request({ ...validPageview, referrer: '' }), {})
    const referrerCall = calls.find((c) => c[0] === 'zincrby' && c[1].startsWith('referrers:'))
    expect(referrerCall[3]).toBe('direct')
  })

  it('calls zincrby on events:{today} for a valid event payload and does not touch pageviews/pages', async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    await handleCollect(request(validEvent), {})
    expect(calls.some((c) => c[0] === 'zincrby' && c[1].startsWith('events:') && c[3] === 'outbound_click')).toBe(true)
    expect(calls.some((c) => c[0] === 'incr')).toBe(false)
    expect(calls.some((c) => c[0] === 'zincrby' && c[1].startsWith('pages:'))).toBe(false)
    expect(calls.some((c) => c[0] === 'zincrby' && c[1].startsWith('countries:'))).toBe(false)
  })

  it("calls zadd on known_dates with today's epoch-day score on every successful write", async () => {
    const { redis, calls } = makeFakeRedis()
    getRedisClient.mockReturnValue(redis)
    await handleCollect(request(validPageview), {})
    const zaddCall = calls.find((c) => c[0] === 'zadd')
    expect(zaddCall[1]).toBe('known_dates')
    expect(typeof zaddCall[2].score).toBe('number')
  })

  it('returns 500 when the Redis pipeline throws', async () => {
    getRedisClient.mockReturnValue({
      pipeline: () => ({
        pfadd: () => {
          throw new Error('boom')
        },
      }),
    })
    const res = await handleCollect(request(validPageview), {})
    expect(res.status).toBe(500)
  })
})
