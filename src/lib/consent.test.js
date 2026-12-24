import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { hasGPCOrDNT, isBotClient, isOwnerExcluded } from './consent.js'
import { getCookie } from './cookies.js'

function clearCookies() {
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    if (name) document.cookie = `${name}=; Max-Age=0; Path=/`
  })
}

beforeEach(() => {
  clearCookies()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('consent', () => {
  it('hasGPCOrDNT returns true when navigator.globalPrivacyControl is true', () => {
    vi.stubGlobal('navigator', { ...navigator, globalPrivacyControl: true })
    expect(hasGPCOrDNT()).toBe(true)
  })

  it('hasGPCOrDNT returns true when navigator.doNotTrack is "1"', () => {
    vi.stubGlobal('navigator', { ...navigator, doNotTrack: '1' })
    expect(hasGPCOrDNT()).toBe(true)
  })

  it('hasGPCOrDNT returns false otherwise', () => {
    vi.stubGlobal('navigator', { ...navigator, globalPrivacyControl: undefined, doNotTrack: '0' })
    expect(hasGPCOrDNT()).toBe(false)
  })

  it('isBotClient returns true when navigator.webdriver is true', () => {
    vi.stubGlobal('navigator', { ...navigator, webdriver: true })
    expect(isBotClient()).toBe(true)
  })

  it('isBotClient returns true for hostname localhost', () => {
    vi.stubGlobal('navigator', { ...navigator, webdriver: false })
    vi.stubGlobal('location', { ...window.location, hostname: 'localhost' })
    expect(isBotClient()).toBe(true)
  })

  it('isBotClient returns true for hostname 127.0.0.1', () => {
    vi.stubGlobal('navigator', { ...navigator, webdriver: false })
    vi.stubGlobal('location', { ...window.location, hostname: '127.0.0.1' })
    expect(isBotClient()).toBe(true)
  })

  it('isBotClient returns false for a normal hostname with webdriver false', () => {
    vi.stubGlobal('navigator', { ...navigator, webdriver: false })
    vi.stubGlobal('location', { ...window.location, hostname: 'michfeng.com' })
    expect(isBotClient()).toBe(false)
  })

  it('isOwnerExcluded returns true and sets mf_owner when ?mf_exclude=1 is present', () => {
    vi.stubGlobal('location', { ...window.location, search: '?mf_exclude=1' })
    expect(isOwnerExcluded()).toBe(true)
    expect(getCookie('mf_owner')).toBe('1')
  })

  it('isOwnerExcluded returns true on a later call via the cookie alone', () => {
    vi.stubGlobal('location', { ...window.location, search: '?mf_exclude=1' })
    isOwnerExcluded()
    vi.stubGlobal('location', { ...window.location, search: '' })
    expect(isOwnerExcluded()).toBe(true)
  })

  it('isOwnerExcluded returns false with neither signal', () => {
    vi.stubGlobal('location', { ...window.location, search: '' })
    expect(isOwnerExcluded()).toBe(false)
  })
})
