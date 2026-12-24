import { getCookie, setCookie } from './cookies.js'
import { hasGPCOrDNT, isBotClient, isOwnerExcluded } from './consent.js'
import { getDeviceType, getViewport } from './device.js'
import { parseUA } from './ua.js'

export const COLLECT_URL = 'https://mf-analytics.michellefeng153.workers.dev/collect'

const VISITOR_COOKIE = 'visitor_id'
const SESSION_COOKIE = 'session_id'
const ONE_YEAR = 31536000
const THIRTY_MINUTES = 1800

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

// Tracks everyone by default — no opt-in gate. Still skips GPC/DNT senders
// (a real legal signal, invisible to everyone else), bots/localhost, and the
// site owner's own excluded browsing.
function canTrack() {
  return !hasGPCOrDNT() && !isBotClient() && !isOwnerExcluded()
}

export function getOrCreateVisitorId() {
  const existing = getCookie(VISITOR_COOKIE)
  if (existing && UUID_RE.test(existing)) return existing
  const id = crypto.randomUUID()
  setCookie(VISITOR_COOKIE, id, ONE_YEAR)
  return id
}

export function getOrCreateSessionId() {
  const existing = getCookie(SESSION_COOKIE)
  const id = existing && UUID_RE.test(existing) ? existing : crypto.randomUUID()
  // Always re-written so the expiry slides forward on every tracked event.
  setCookie(SESSION_COOKIE, id, THIRTY_MINUTES)
  return id
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']

export function buildPayload(type, extra = {}) {
  const params = new URLSearchParams(location.search)
  const utm = {}
  for (const key of UTM_KEYS) {
    const value = params.get(key)
    if (value) utm[key] = value
  }
  const { browser, os } = parseUA(navigator.userAgent)
  const viewport = getViewport()

  return {
    type,
    path: location.pathname,
    referrer: document.referrer || '',
    device_type: getDeviceType(),
    viewport_width: viewport.width,
    viewport_height: viewport.height,
    browser,
    os,
    visitor_id: getOrCreateVisitorId(),
    session_id: getOrCreateSessionId(),
    ...utm,
    ...extra,
  }
}

function send(payload) {
  const body = JSON.stringify(payload)
  if (navigator.sendBeacon) {
    const ok = navigator.sendBeacon(COLLECT_URL, new Blob([body], { type: 'text/plain' }))
    if (ok) return
  }
  fetch(COLLECT_URL, {
    method: 'POST',
    mode: 'cors',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain' },
    body,
  }).catch(() => {})
}

export function trackPageview() {
  if (!canTrack()) return
  send(buildPayload('pageview'))
}

export function trackEvent(name, detail) {
  if (!canTrack()) return
  const event_detail = detail === undefined ? undefined : typeof detail === 'string' ? detail : JSON.stringify(detail)
  send(buildPayload('event', { event_name: name, event_detail }))
}
