import { describe, it, expect } from 'vitest'
import { checkBasicAuth } from './auth.js'

const env = { DASHBOARD_PASSWORD: 'correct-horse-battery-staple' }

function basicAuthHeader(user, pass) {
  return 'Basic ' + btoa(`${user}:${pass}`)
}

describe('checkBasicAuth', () => {
  it('returns false when Authorization is missing', () => {
    const request = new Request('https://example.com/analytics')
    expect(checkBasicAuth(request, env)).toBe(false)
  })

  it('returns false for a non-Basic scheme', () => {
    const request = new Request('https://example.com/analytics', {
      headers: { Authorization: 'Bearer sometoken' },
    })
    expect(checkBasicAuth(request, env)).toBe(false)
  })

  it("returns false when password doesn't match", () => {
    const request = new Request('https://example.com/analytics', {
      headers: { Authorization: basicAuthHeader('admin', 'wrong-password') },
    })
    expect(checkBasicAuth(request, env)).toBe(false)
  })

  it('returns true when password matches, regardless of username', () => {
    const request = new Request('https://example.com/analytics', {
      headers: { Authorization: basicAuthHeader('whatever', 'correct-horse-battery-staple') },
    })
    expect(checkBasicAuth(request, env)).toBe(true)
  })
})
