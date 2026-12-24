import { describe, it, expect, afterEach, vi } from 'vitest'
import { getDeviceType, getViewport } from './device.js'

afterEach(() => {
  vi.unstubAllGlobals()
})

function setWidth(width) {
  vi.stubGlobal('window', { ...window, innerWidth: width, innerHeight: window.innerHeight })
}

describe('device', () => {
  it('returns mobile below 640', () => {
    setWidth(639)
    expect(getDeviceType()).toBe('mobile')
  })

  it('returns tablet between 640 and 1023', () => {
    setWidth(640)
    expect(getDeviceType()).toBe('tablet')
    setWidth(1023)
    expect(getDeviceType()).toBe('tablet')
  })

  it('returns desktop at 1024+', () => {
    setWidth(1024)
    expect(getDeviceType()).toBe('desktop')
  })

  it('getViewport returns current innerWidth/innerHeight', () => {
    vi.stubGlobal('window', { ...window, innerWidth: 800, innerHeight: 600 })
    expect(getViewport()).toEqual({ width: 800, height: 600 })
  })
})
