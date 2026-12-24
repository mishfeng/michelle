// Same glyph as assets/site/icon-arrow-up-right.svg, inlined so it can take its
// color from the surrounding text (`currentColor`) instead of being baked to
// solid black. Used wherever the arrow sits next to a caption and should match
// that caption's color/opacity — the <img> version is still fine on its own.
export default function ArrowUpRight({ className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M6.4 18L5 16.6L14.6 7H6V5h12v12h-2V8.4L6.4 18Z" fill="currentColor" />
    </svg>
  )
}
