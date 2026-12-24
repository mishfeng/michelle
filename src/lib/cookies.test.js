import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { setCookie, getCookie, deleteCookie } from './cookies.js'

// document.cookie's accessor normally hides the attributes (Max-Age,
// SameSite, Secure) on read — they only ever exist in the string that gets
// *written*. Wrap the real accessor so tests can assert on exactly what was
// written, not just what the browser lets you read back.
const realDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie')
let lastWrite = ''

beforeEach(() => {
  lastWrite = ''
  Object.defineProperty(document, 'cookie', {
    configurable: true,
    get: () => realDescriptor.get.call(document),
    set: (value) => {
      lastWrite = value
      realDescriptor.set.call(document, value)
    },
  })
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    if (name) realDescriptor.set.call(document, `${name}=; Max-Age=0; Path=/`)
  })
})

afterEach(() => {
  Object.defineProperty(document, 'cookie', realDescriptor)
})

describe('cookies', () => {
  it('writes Max-Age/Path=//SameSite=Lax', () => {
    setCookie('foo', 'bar', 100)
    expect(lastWrite).toContain('foo=bar')
    expect(lastWrite).toContain('Max-Age=100')
    expect(lastWrite).toContain('Path=/')
    expect(lastWrite).toContain('SameSite=Lax')
  })

  it('omits Secure on http (jsdom test URL defaults to http://localhost)', () => {
    setCookie('foo', 'bar', 100)
    expect(lastWrite).not.toContain('Secure')
  })

  it('appends Secure when location.protocol is https', () => {
    vi.stubGlobal('location', { ...window.location, protocol: 'https:' })
    setCookie('foo', 'bar', 100)
    expect(lastWrite).toContain('Secure')
    vi.unstubAllGlobals()
  })

  it('getCookie returns the value for an existing cookie', () => {
    setCookie('name', 'value', 100)
    expect(getCookie('name')).toBe('value')
  })

  it('getCookie returns null when absent', () => {
    expect(getCookie('does-not-exist')).toBeNull()
  })

  it('getCookie decodes URI-encoded values', () => {
    setCookie('name', 'a b/c', 100)
    expect(getCookie('name')).toBe('a b/c')
  })

  it('deleteCookie overwrites with Max-Age=0', () => {
    setCookie('temp', 'x', 100)
    expect(getCookie('temp')).toBe('x')
    deleteCookie('temp')
    expect(lastWrite).toContain('Max-Age=0')
    expect(getCookie('temp')).toBeNull()
  })
})
