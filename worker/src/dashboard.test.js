import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('./redis.js', () => ({ getRedisClient: vi.fn() }))

import { getRedisClient } from './redis.js'
import { handleDashboard } from './dashboard.js'

const env = { DASHBOARD_PASSWORD: 'secret123' }

function authedRequest(path = '/analytics', password = 'secret123') {
  return new Request(`https://example.com${path}`, {
    headers: { Authorization: 'Basic ' + btoa(`admin:${password}`) },
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  getRedisClient.mockReturnValue({
    zrange: vi.fn(async () => []),
    pfcount: vi.fn(async () => 0),
    mget: vi.fn(async () => []),
    zunionstore: vi.fn(async () => {}),
    expire: vi.fn(async () => {}),
  })
})

describe('handleDashboard', () => {
  it('returns 401 with WWW-Authenticate when Authorization is missing', async () => {
    const res = await handleDashboard(new Request('https://example.com/analytics'), env)
    expect(res.status).toBe(401)
    expect(res.headers.get('WWW-Authenticate')).toMatch(/Basic/)
  })

  it('returns 401 for a wrong password', async () => {
    const res = await handleDashboard(authedRequest('/analytics', 'wrong'), env)
    expect(res.status).toBe(401)
  })

  it('returns 200 with text/html when Authorization is correct', async () => {
    const res = await handleDashboard(authedRequest(), env)
    expect(res.status).toBe(200)
    expect(res.headers.get('Content-Type')).toMatch(/text\/html/)
  })

  it('defaults to 7d when no range param is given', async () => {
    const res = await handleDashboard(authedRequest(), env)
    const body = await res.text()
    expect(body).toContain('class="tab active" href="?range=7d"')
  })

  it('falls back to 7d for an invalid range param', async () => {
    const res = await handleDashboard(authedRequest('/analytics?range=bogus'), env)
    const body = await res.text()
    expect(body).toContain('class="tab active" href="?range=7d"')
  })

  it('escapes HTML-special characters in top-page/referrer/event strings before embedding them', async () => {
    getRedisClient.mockReturnValue({
      zrange: vi.fn(async () => ['/<script>alert(1)</script>', 1]),
      pfcount: vi.fn(async () => 0),
      mget: vi.fn(async () => []),
      zunionstore: vi.fn(async () => {}),
      expire: vi.fn(async () => {}),
    })
    const res = await handleDashboard(authedRequest(), env)
    const body = await res.text()
    expect(body).not.toContain('<script>alert(1)</script>')
    expect(body).toContain('&lt;script&gt;')
  })
})
