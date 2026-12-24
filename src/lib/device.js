// Thresholds match Tailwind v4's own default `sm`(640)/`lg`(1024) breakpoints,
// so "device type" lines up with how the site itself defines mobile/desktop.
export function getDeviceType() {
  const width = window.innerWidth
  if (width < 640) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

export function getViewport() {
  return { width: window.innerWidth, height: window.innerHeight }
}
