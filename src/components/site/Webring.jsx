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
// replaced (and the custom cursor). The widget scales its mark to 2.5x
// --webring-size, but the top ~43% of that box is empty sky for the sunrise to
// rise into, so 0.9rem gives a 36px box holding ~20px of actual mountain —
// about the ink the 25px hearts had, rather than 25px of mostly-empty box.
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
        '--webring-size': '0.9rem',
        '--webring-color': '#7a5138',
        '--webring-accent': '#cba881',
      }}
    />
  )
}
