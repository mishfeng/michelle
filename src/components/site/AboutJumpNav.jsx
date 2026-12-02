import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { SCALE, DESKTOP_BREAKPOINT } from '../../scale.js'

// Figma node 309:373 ("Experience / Philosophy / Side quests" left rail) — a
// plain vertical stack of labels at 50% opacity, gap-[12px], no bullets or
// connecting lines. Sits beside the intro photo/bio row and pins in place
// while the page scrolls.
//
// CSS `position: sticky` does NOT work here: ScaleWrapper (shared with
// Home/Play/PlanIT/CapitalOne, so it can't be touched from here) renders the
// whole page inside a `transform: scale(SCALE)` ancestor once the viewport
// passes DESKTOP_BREAKPOINT, and a transformed ancestor breaks sticky in
// every browser tested — confirmed by measuring the nav's screen position
// while scrolling: it just scrolled off with the page instead of pinning.
// This reimplements "stick at STICKY_TOP" manually: keep an in-flow
// placeholder for layout spacing, and once its natural position would go
// above STICKY_TOP, render a `position: fixed` clone through a portal
// straight into <body> (escaping the transformed ancestor, where `fixed`
// actually means fixed-to-viewport again), scaled/positioned to sit exactly
// where the in-flow copy would have been.
const SCROLL_OFFSET = 64
const STICKY_TOP = 100
const MIN_WIDTH_FOR_PIN = 640 // matches the site's existing `sm:` sticky convention (see PlayTagList)
const NAV_WIDTH = 129

export default function AboutJumpNav({ items }) {
  const placeholderRef = useRef(null)
  const [pin, setPin] = useState(null)
  const [activeId, setActiveId] = useState(items[0]?.targetId ?? null)
  // Items with `children` (just "Side quests") expand an indented sub-list of
  // anchors while hovered or scrolled into, and collapse once the user leaves
  // (scrolls/mouses away) or clicks the parent link again while it's open.
  // `hoveredId` tracks which parent is currently hovered (the hover target
  // wraps both the link and the sub-list, so moving into the list itself
  // doesn't close it). `closedOverrides` is the "clicked shut" flag per
  // parent id — it forces collapsed even while still hovered/active, and
  // gets cleared again once the user actually leaves, so the next hover or
  // scroll-in reopens it normally instead of staying stuck shut.
  const [hoveredId, setHoveredId] = useState(null)
  const [closedOverrides, setClosedOverrides] = useState({})

  useEffect(() => {
    let frame = null

    const measure = () => {
      frame = null
      const el = placeholderRef.current
      if (!el) return

      if (window.innerWidth < MIN_WIDTH_FOR_PIN) {
        setPin(null)
        return
      }

      const scale = window.innerWidth >= DESKTOP_BREAKPOINT ? SCALE : 1
      const rect = el.getBoundingClientRect()

      setPin((prev) => {
        if (rect.top > STICKY_TOP) return prev ? null : prev
        if (prev && Math.abs(prev.left - rect.left) < 0.5 && prev.scale === scale) return prev
        return { left: rect.left, scale }
      })
    }

    const onScrollOrResize = () => {
      if (frame) return
      frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [])

  const handleClick = (event, item) => {
    event.preventDefault()
    setActiveId(item.targetId)
    if (item.children) {
      const isActiveSection = activeId === item.targetId || item.children.some((child) => child.targetId === activeId)
      const isHovered = hoveredId === item.targetId
      const wasExpanded = (isHovered || isActiveSection) && !closedOverrides[item.targetId]
      setClosedOverrides((prev) => ({ ...prev, [item.targetId]: wasExpanded }))
    }
    const target = document.getElementById(item.targetId)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET
    window.scrollTo({ top, behavior: 'smooth' })
  }

  // Once a parent's sub-list is no longer hovered AND the scroll position has
  // moved past its whole section (including all its children), clear its
  // closed-override — otherwise a click-to-close while still in the section
  // would leave it unable to reopen on the next hover/scroll-in.
  useEffect(() => {
    setClosedOverrides((prev) => {
      let changed = false
      const next = { ...prev }
      items.forEach((item) => {
        if (!item.children) return
        const isActiveSection = activeId === item.targetId || item.children.some((child) => child.targetId === activeId)
        const isHovered = hoveredId === item.targetId
        if (!isActiveSection && !isHovered && next[item.targetId]) {
          next[item.targetId] = false
          changed = true
        }
      })
      return changed ? next : prev
    })
  }, [activeId, hoveredId, items])

  // Scroll-spy, same "latest section to enter the top band wins" approach as
  // the case study Sidebar — whichever section is nearest the top of the
  // viewport gets the bold/black nav state. Flattened to include each
  // expandable parent's children, so scrolling through e.g. the Florence
  // card bolds it specifically (and keeps its parent's sub-list expanded).
  useEffect(() => {
    const ids = items.flatMap((item) => [item.targetId, ...(item.children?.map((child) => child.targetId) ?? [])])
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (sections.length === 0) return

    const visibleRatios = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let latestVisibleId = null
        for (const id of ids) {
          if ((visibleRatios.get(id) ?? 0) > 0) {
            latestVisibleId = id
          }
        }
        if (latestVisibleId) setActiveId(latestVisibleId)
      },
      { rootMargin: '0px 0px -75% 0px', threshold: [0, 1] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items])

  const links = items.map((item) => {
    if (!item.children) {
      return (
        <a
          key={item.targetId}
          href={`#${item.targetId}`}
          onClick={(event) => handleClick(event, item)}
          className={`cursor-pointer font-body text-[16px] leading-normal tracking-[0.32px] transition-colors ${
            item.targetId === activeId ? 'font-medium text-black' : 'text-black/50 hover:text-black'
          }`}
        >
          {item.label}
        </a>
      )
    }

    const isActiveSection = item.targetId === activeId || item.children.some((child) => child.targetId === activeId)
    const isHovered = hoveredId === item.targetId
    const isExpanded = (isHovered || isActiveSection) && !closedOverrides[item.targetId]

    return (
      <div
        key={item.targetId}
        onMouseEnter={() => setHoveredId(item.targetId)}
        onMouseLeave={() => setHoveredId((prev) => (prev === item.targetId ? null : prev))}
      >
        <a
          href={`#${item.targetId}`}
          onClick={(event) => handleClick(event, item)}
          className={`cursor-pointer font-body text-[16px] leading-normal tracking-[0.32px] transition-colors ${
            isActiveSection ? 'font-medium text-black' : 'text-black/50 hover:text-black'
          }`}
        >
          {item.label}
        </a>
        {/* Back in normal flex flow (not absolutely positioned) so it genuinely
            pushes "Writing" down while expanded, and the grid-row 0fr/1fr trick
            genuinely collapses to 0 height while closed — no stray gap. Text
            size/indent are tuned (13px, pl-2) to fit the longest label
            ("Linkedin Creator", ~115px at this size) inside the nav's existing
            129px column with a few px to spare, so nothing needs to overflow
            or wrap and the main content column's width is untouched. */}
        <div
          className="grid transition-[grid-template-rows,margin-top] duration-300 ease-out"
          style={{ gridTemplateRows: isExpanded ? '1fr' : '0fr', marginTop: isExpanded ? 12 : 0 }}
        >
          <div className="flex min-h-0 flex-col gap-[10px] overflow-hidden pl-2">
            {item.children.map((child, index) => (
              <a
                key={child.targetId}
                href={`#${child.targetId}`}
                onClick={(event) => handleClick(event, child)}
                className={`cursor-pointer whitespace-nowrap font-body text-[13px] leading-normal tracking-[0.28px] transition-colors ${
                  child.targetId === activeId ? 'font-medium text-black' : 'text-black/50 hover:text-black'
                }`}
              >
                {index + 1}. {child.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    )
  })

  return (
    <div
      ref={placeholderRef}
      className="hidden sm:block"
      style={{ width: NAV_WIDTH, visibility: pin ? 'hidden' : 'visible' }}
    >
      <nav className="flex shrink-0 flex-col gap-[12px]" style={{ width: NAV_WIDTH }}>
        {links}
      </nav>
      {pin &&
        createPortal(
          <div
            style={{
              position: 'fixed',
              top: STICKY_TOP,
              left: pin.left,
              transform: `scale(${pin.scale})`,
              transformOrigin: 'top left',
            }}
          >
            <nav className="flex shrink-0 flex-col gap-[12px]" style={{ width: NAV_WIDTH }}>
              {links}
            </nav>
          </div>,
          document.body
        )}
    </div>
  )
}
