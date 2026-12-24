import { useEffect } from 'react'
import { trackPageview } from '../../lib/analytics.js'

// Mounted once per page (next to <CustomCursor />) purely to fire the
// pageview tracking call on mount — tracking is automatic with no opt-in
// gate, so there's no banner UI to render.
export default function ConsentBanner() {
  useEffect(() => {
    trackPageview()
  }, [])

  return null
}
