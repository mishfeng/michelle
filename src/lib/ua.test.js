import { describe, it, expect } from 'vitest'
import { parseUA } from './ua.js'

const UAS = {
  chromeWindows:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  safariMac:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
  firefoxLinux: 'Mozilla/5.0 (X11; Linux x86_64; rv:121.0) Gecko/20100101 Firefox/121.0',
  edgeWindows:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0',
  mobileSafariIOS:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  chromeAndroid:
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
}

describe('parseUA', () => {
  it('detects Chrome on Windows', () => {
    expect(parseUA(UAS.chromeWindows)).toEqual({ browser: 'Chrome', os: 'Windows' })
  })

  it('detects Safari on macOS', () => {
    expect(parseUA(UAS.safariMac)).toEqual({ browser: 'Safari', os: 'macOS' })
  })

  it('detects Firefox on Linux', () => {
    expect(parseUA(UAS.firefoxLinux)).toEqual({ browser: 'Firefox', os: 'Linux' })
  })

  it('detects Edge and does not misclassify as Chrome', () => {
    expect(parseUA(UAS.edgeWindows)).toEqual({ browser: 'Edge', os: 'Windows' })
  })

  it('detects Mobile Safari on iOS', () => {
    expect(parseUA(UAS.mobileSafariIOS)).toEqual({ browser: 'Safari', os: 'iOS' })
  })

  it('detects Chrome on Android', () => {
    expect(parseUA(UAS.chromeAndroid)).toEqual({ browser: 'Chrome', os: 'Android' })
  })

  it('returns unknown/unknown for an empty UA', () => {
    expect(parseUA('')).toEqual({ browser: 'unknown', os: 'unknown' })
  })

  it('returns unknown/unknown for an unrecognized UA', () => {
    expect(parseUA('SomeWeirdClient/1.0')).toEqual({ browser: 'unknown', os: 'unknown' })
  })
})
