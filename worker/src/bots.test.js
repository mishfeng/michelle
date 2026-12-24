import { describe, it, expect } from 'vitest'
import { isBotUA } from './bots.js'

describe('isBotUA', () => {
  it('true for Googlebot', () => {
    expect(isBotUA('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)')).toBe(true)
  })

  it('true for Bingbot', () => {
    expect(isBotUA('Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)')).toBe(true)
  })

  it('true for AhrefsBot/SemrushBot', () => {
    expect(isBotUA('Mozilla/5.0 (compatible; AhrefsBot/7.0)')).toBe(true)
    expect(isBotUA('Mozilla/5.0 (compatible; SemrushBot/7~bl)')).toBe(true)
  })

  it('true for empty UA', () => {
    expect(isBotUA('')).toBe(true)
    expect(isBotUA(undefined)).toBe(true)
  })

  it('false for a normal Chrome desktop UA', () => {
    expect(
      isBotUA('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36'),
    ).toBe(false)
  })
})
