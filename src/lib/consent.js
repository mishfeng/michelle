import { getCookie, setCookie } from './cookies.js'

const OWNER_COOKIE = 'mf_owner'
const TEN_YEARS = 315360000

// GPC is a California (CCPA/CPRA) legal signal that has to be honored
// regardless of any other tracking default; DNT is the same idea, weaker
// legal footing but free to respect since so few visitors send it.
export function hasGPCOrDNT() {
  return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'
}

export function isBotClient() {
  if (navigator.webdriver) return true
  const host = location.hostname
  return host === 'localhost' || host === '127.0.0.1'
}

// Visiting with ?mf_exclude=1 once permanently opts the owner's own browsing
// out of tracking — the side effect (writing the cookie) happens here so
// callers never need to special-case the query-param path themselves.
export function isOwnerExcluded() {
  if (getCookie(OWNER_COOKIE) === '1') return true
  if (new URLSearchParams(location.search).get('mf_exclude') === '1') {
    setCookie(OWNER_COOKIE, '1', TEN_YEARS)
    return true
  }
  return false
}
