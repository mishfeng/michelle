import { useState } from 'react'

// Tabbed listicle box, same visual shell as WritingSection (bordered
// #f8f8f8 panel) but swaps the list+reading-pane layout for a top tab row
// + grouped bullet listicles (each category can hold several named
// sub-groups, e.g. Entertainment -> Books / Movies / TV) per category.
export default function FavoritesSection({ categories, className = '' }) {
  const [activeId, setActiveId] = useState(categories[0]?.id)
  const active = categories.find((category) => category.id === activeId) ?? categories[0]

  return (
    <div
      className={`flex flex-col rounded-[8px] border-[0.5px] border-[#ddd] bg-[#f8f8f8] sm:h-[420px] sm:min-h-[171px] sm:resize-y sm:overflow-auto ${className}`}
    >
      <div className="shrink-0 px-4 pt-4">
        <p className="font-body text-[16px] font-semibold leading-normal tracking-[0.1px] text-black">
          2026 favorites
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap gap-2 border-b-[0.5px] border-[#ddd] p-3">
        {categories.map((category) => {
          const isActive = category.id === active.id
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveId(category.id)}
              aria-pressed={isActive}
              className={`shrink-0 rounded-[6px] px-3 py-1.5 font-body text-[14px] leading-normal tracking-[0.1px] text-black transition-colors hover:bg-[#eeeeee] focus:outline-none focus-visible:ring-1 focus-visible:ring-black/20 ${
                isActive ? 'font-bold' : 'font-normal text-black/60'
              }`}
            >
              {category.label}
            </button>
          )
        })}
      </div>

      <div className="relative min-h-0 flex-1">
        <div className="flex flex-col gap-6 p-6 sm:h-full sm:overflow-y-auto">
          {active.groups.map((group) => (
            <div key={group.heading} className="flex flex-col gap-2">
              <p className="font-body text-[16px] font-semibold leading-normal tracking-[0.1px] text-black">
                {group.heading}
              </p>
              <ul className="flex flex-col gap-1.5 font-body text-[16px] leading-normal tracking-[0.1px] text-black">
                {group.items.map((item, index) => {
                  const text = typeof item === 'string' ? item : item.text
                  const domain = typeof item === 'string' ? undefined : item.domain
                  const url = typeof item === 'string' ? undefined : item.url
                  return (
                    <li key={index} className="flex items-center gap-2">
                      {domain ? (
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                          alt=""
                          className="size-4 shrink-0 rounded-[3px] border-[0.5px] border-black/10 bg-white object-contain"
                        />
                      ) : (
                        <span className="flex w-4 shrink-0 justify-center text-black/40">·</span>
                      )}
                      {url ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener"
                          className="transition-colors hover:text-black/60 hover:underline underline-offset-2"
                        >
                          {text}
                        </a>
                      ) : (
                        <span>{text}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-10 bg-gradient-to-t from-[#f8f8f8] to-transparent sm:block" />
      </div>
    </div>
  )
}
