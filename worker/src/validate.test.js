import { describe, it, expect } from 'vitest'
import { validatePayload } from './validate.js'

const base = {
  type: 'pageview',
  visitor_id: '11111111-1111-4111-8111-111111111111',
  session_id: '22222222-2222-4222-8222-222222222222',
  path: '/',
  referrer: '',
  device_type: 'desktop',
  viewport_width: 1440,
  viewport_height: 900,
  browser: 'Chrome',
  os: 'macOS',
}

describe('validatePayload', () => {
  it('accepts a well-formed pageview payload', () => {
    const result = validatePayload(base)
    expect(result.ok).toBe(true)
  })

  it('accepts a well-formed event payload', () => {
    const result = validatePayload({ ...base, type: 'event', event_name: 'outbound_click' })
    expect(result.ok).toBe(true)
    expect(result.value.event_name).toBe('outbound_click')
  })

  it('rejects missing visitor_id', () => {
    const { visitor_id, ...rest } = base
    expect(validatePayload(rest).ok).toBe(false)
  })

  it('rejects malformed (non-UUIDv4) visitor_id', () => {
    expect(validatePayload({ ...base, visitor_id: 'not-a-uuid' }).ok).toBe(false)
  })

  it('rejects missing session_id', () => {
    const { session_id, ...rest } = base
    expect(validatePayload(rest).ok).toBe(false)
  })

  it('rejects event payload missing event_name', () => {
    expect(validatePayload({ ...base, type: 'event' }).ok).toBe(false)
  })

  it('rejects type outside the allowed enum', () => {
    expect(validatePayload({ ...base, type: 'bogus' }).ok).toBe(false)
  })

  it('rejects path over 500 chars', () => {
    expect(validatePayload({ ...base, path: '/' + 'a'.repeat(500) }).ok).toBe(false)
  })

  it('rejects path not starting with /', () => {
    expect(validatePayload({ ...base, path: 'no-leading-slash' }).ok).toBe(false)
  })

  it('rejects device_type outside the enum', () => {
    expect(validatePayload({ ...base, device_type: 'toaster' }).ok).toBe(false)
  })

  it('rejects utm_source over 200 chars but keeps the rest of the payload valid', () => {
    const result = validatePayload({ ...base, utm_source: 'a'.repeat(201) })
    expect(result.ok).toBe(true)
    expect(result.value.utm_source).toBeUndefined()
  })

  it('strips unknown fields from the normalized output', () => {
    const result = validatePayload({ ...base, evil: '<script>alert(1)</script>', __proto__: { polluted: true } })
    expect(result.ok).toBe(true)
    expect(result.value.evil).toBeUndefined()
    expect(result.value.polluted).toBeUndefined()
  })
})
