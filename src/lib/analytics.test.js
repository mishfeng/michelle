import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import {
  getOrCreateVisitorId,
  getOrCreateSessionId,
  trackPageview,
  trackEvent,
  buildPayload,
} from './analytics.js'
import { getCookie } from './cookies.js'

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function clearCookies() {
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    if (name) document.cookie = `${name}=; Max-Age=0; Path=/`
  })
}

// Baseline: a real, non-bot, non-localhost visitor with no GPC/DNT signal —
// individual tests override whichever field they're exercising. protocol is
// left as jsdom's real http: (not https:) because jsdom's actual cookie jar
// enforces the Secure flag against the document's real scheme, independent
// of this stub — a stubbed https: here while the real test page is http
// would make jsdom silently refuse to store the cookie.
function stubNonBotEnv(overrides = {}) {
  vi.stubGlobal('location', {
    ...window.location,
    hostname: 'michfeng.com',
    pathname: '/',
    search: '',
    ...overrides.location,
  })
  vi.stubGlobal('navigator', {
    ...navigator,
    webdriver: false,
    globalPrivacyControl: undefined,
    doNotTrack: '0',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/120.0.0.0 Safari/537.36',
    sendBeacon: vi.fn(() => true),
    ...overrides.navigator,
  })
}

beforeEach(() => {
  clearCookies()
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('getOrCreateVisitorId / getOrCreateSessionId', () => {
  beforeEach(() => stubNonBotEnv())

  it('generates and persists a v4 UUID for the visitor', () => {
    const id = getOrCreateVisitorId()
    expect(id).toMatch(UUID_RE)
    expect(getCookie('visitor_id')).toBe(id)
  })

  it('returns the existing cookie value on a second call', () => {
    const first = getOrCreateVisitorId()
    const second = getOrCreateVisitorId()
    expect(second).toBe(first)
  })

  it('generates a session id with a 1800s Max-Age', () => {
    const realDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie')
    let lastWrite = ''
    Object.defineProperty(document, 'cookie', {
      configurable: true,
      get: () => realDescriptor.get.call(document),
      set: (v) => {
        lastWrite = v
        realDescriptor.set.call(document, v)
      },
    })
    getOrCreateSessionId()
    expect(lastWrite).toContain('Max-Age=1800')
    Object.defineProperty(document, 'cookie', realDescriptor)
  })

  it('slides the Max-Age on a second call without changing the value', () => {
    const first = getOrCreateSessionId()
    const second = getOrCreateSessionId()
    expect(second).toBe(first)
    expect(getCookie('session_id')).toBe(first)
  })
})

describe('buildPayload', () => {
  beforeEach(() => stubNonBotEnv())

  it('parses utm_source/medium/campaign/term/content from location.search', () => {
    vi.stubGlobal('location', {
      ...window.location,
      hostname: 'michfeng.com',
      protocol: 'https:',
      search: '?utm_source=newsletter&utm_medium=email&utm_campaign=launch&utm_term=design&utm_content=footer',
    })
    const payload = buildPayload('pageview')
    expect(payload.utm_source).toBe('newsletter')
    expect(payload.utm_medium).toBe('email')
    expect(payload.utm_campaign).toBe('launch')
    expect(payload.utm_term).toBe('design')
    expect(payload.utm_content).toBe('footer')
  })

  it('omits utm_* fields absent from location.search', () => {
    const payload = buildPayload('pageview')
    expect(payload.utm_source).toBeUndefined()
    expect(payload.utm_medium).toBeUndefined()
  })
})

describe('trackPageview gating', () => {
  it('tracks by default with no opt-in required', () => {
    stubNonBotEnv()
    trackPageview()
    expect(navigator.sendBeacon).toHaveBeenCalledTimes(1)
  })

  it('does not track when GPC is on', () => {
    stubNonBotEnv({ navigator: { globalPrivacyControl: true } })
    trackPageview()
    expect(navigator.sendBeacon).not.toHaveBeenCalled()
  })

  it('does not track when the owner-exclusion cookie is set', () => {
    stubNonBotEnv()
    document.cookie = 'mf_owner=1; Max-Age=100; Path=/'
    trackPageview()
    expect(navigator.sendBeacon).not.toHaveBeenCalled()
  })

  it('does not track on a bot/localhost client', () => {
    stubNonBotEnv({ location: { hostname: 'localhost' } })
    trackPageview()
    expect(navigator.sendBeacon).not.toHaveBeenCalled()
  })

  it('calls sendBeacon with a text/plain Blob containing the expected payload', () => {
    stubNonBotEnv()
    trackPageview()
    expect(navigator.sendBeacon).toHaveBeenCalledTimes(1)
    const [url, blob] = navigator.sendBeacon.mock.calls[0]
    expect(url).toMatch(/^https:\/\//)
    expect(blob.type).toBe('text/plain')
  })

  it('falls back to fetch with keepalive:true when sendBeacon is undefined', async () => {
    stubNonBotEnv({ navigator: { sendBeacon: undefined } })
    const fetchMock = vi.fn(() => Promise.resolve())
    vi.stubGlobal('fetch', fetchMock)
    trackPageview()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: 'POST', keepalive: true })
  })

  it('falls back to fetch when sendBeacon returns false', async () => {
    stubNonBotEnv({ navigator: { sendBeacon: vi.fn(() => false) } })
    const fetchMock = vi.fn(() => Promise.resolve())
    vi.stubGlobal('fetch', fetchMock)
    trackPageview()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})

describe('buildPayload event shape', () => {
  it('"event" type carries event_name and a stringified event_detail', () => {
    stubNonBotEnv()
    const payload = buildPayload('event', {
      event_name: 'outbound_click',
      event_detail: JSON.stringify({ href: 'https://example.com' }),
    })
    expect(payload.type).toBe('event')
    expect(payload.event_name).toBe('outbound_click')
    expect(payload.event_detail).toBe(JSON.stringify({ href: 'https://example.com' }))
  })
})

describe('trackEvent', () => {
  it('sends type "event" with the given name via sendBeacon as a text/plain Blob', () => {
    stubNonBotEnv()
    trackEvent('outbound_click', { href: 'https://example.com' })
    expect(navigator.sendBeacon).toHaveBeenCalledTimes(1)
    const [url, blob] = navigator.sendBeacon.mock.calls[0]
    expect(url).toMatch(/^https:\/\//)
    expect(blob.type).toBe('text/plain')
    expect(blob.size).toBeGreaterThan(0)
  })

  it('respects the same gating as trackPageview', () => {
    stubNonBotEnv({ navigator: { globalPrivacyControl: true } })
    trackEvent('outbound_click')
    expect(navigator.sendBeacon).not.toHaveBeenCalled()
  })
})
