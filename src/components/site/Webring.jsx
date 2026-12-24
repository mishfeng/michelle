import { useEffect } from 'react'

const RING_ORIGIN = 'https://mount-tam.com'
const SLUG = 'michelle-feng'

// Mount Tam Webring badge (mount-tam.com) — "‹ mountain ›", where the mountain
// links to the ring and the arrows step to the previous/next member site.
//
// The ring ships embed.js as a script widget that scans for
// div[data-webring="mount-tam"] once, at script-execution time, with no
// MutationObserver. A plain <script defer> in index.html would therefore race
// React's first paint and usually find nothing, so the script is appended here
// from an effect instead — by then this div is in the DOM. The widget's own
// `if (!el.shadowRoot)` guard makes a second mount (StrictMode's double-invoked
// effect in dev) a no-op, so the script tag is created once per page load and
// left in place.
//
// Everything the widget renders lives in a shadow root, so none of the site's
// CSS reaches it and none of its CSS leaks out; it's styled only through the
// custom properties below, in the same brand brown as the heart icons it
// replaced (and the custom cursor). Sizing is indirect: the widget scales its
// mark to 2.5x --webring-size, and the mountain fills only the bottom 56.8% of
// that box (the rest is empty sky for the sunrise to rise into). 1.1rem is
// what makes the mountain itself 25px tall — 1.1 * 16 * 2.5 * 0.568 ≈ 25.
// The footer renders a badge in each of its two layouts (one mobile, one
// desktop), but the ring only needs fetching once — the single script run
// finds every data-webring div on the page, and both are already committed by
// the time a deferred script executes.
let scriptRequested = false

export default function Webring({ className = '' }) {
  useEffect(() => {
    if (scriptRequested) return
    scriptRequested = true
    const script = document.createElement('script')
    script.src = `${RING_ORIGIN}/embed.js`
    script.defer = true
    document.body.appendChild(script)
  }, [])

  return (
    <div
      data-webring="mount-tam"
      data-member={SLUG}
      className={className}
      style={{
        '--webring-size': '1.1rem',
        '--webring-color': '#7a5138',
        '--webring-accent': '#cba881',
      }}
    />
  )
}
