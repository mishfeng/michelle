import iconArrowUpRight from '../../assets/site/icon-arrow-up-right.svg'
import iconArrowUpRightWhite from '../../assets/site/icon-arrow-up-right-white.svg'
import ArrowUpRight from './ArrowUpRight.jsx'

// Figma pattern repeated for each Side Quests entry (e.g. nodes 309:433 card +
// 348:976/309:432/309:434-436+348:979/309:441-442 for "LinkedIn Creator") — a
// #f8f8f8/#ddd card. Header row is icon + title + an outbound arrow link (in
// place of the old separate "View here" pill) on the left, date right-aligned
// to match the photo row's own right edge; then the description (658px wrap,
// 16px below the header); then the fixed (non-scrolling) row of photos, each
// with its own caption, last.
const TILT_CLASSES = [
  'group-hover/photo:-rotate-2',
  'group-hover/photo:rotate-1',
  'group-hover/photo:-rotate-1',
  'group-hover/photo:rotate-2',
]

// Figma's per-image pixel widths (each entry's own image.width) only apply at
// sm+ — on mobile every entry has exactly 4 photos, so a plain 2-col grid puts
// the first two side by side and the last two side by side under them, each
// caption still directly beneath its own photo.
export default function SideQuestSection({
  id,
  icon,
  iconSize = 40,
  title,
  viewHereHref,
  description,
  dateRange,
  images,
}) {
  return (
    <section id={id} className="flex min-w-0 flex-col gap-6 rounded-[8px] border-[0.5px] border-[#ddd] bg-[#f8f8f8] p-6 sm:p-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={icon} alt="" style={{ height: iconSize, width: iconSize }} className="shrink-0 object-contain" />
            <h3 className="font-body text-[24px] leading-normal tracking-[0.1px] text-black">{title}</h3>
            <a href={viewHereHref} target="_blank" rel="noopener" aria-label={`View ${title}`} className="transition-opacity hover:opacity-60">
              <img src={iconArrowUpRight} alt="" className="size-6" />
            </a>
          </div>
          <p className="font-body text-[16px] leading-normal tracking-[0.1px] text-black">{dateRange}</p>
        </div>

        <p className="w-full max-w-[658px] font-body text-[16px] leading-normal tracking-[0.1px] text-black">
          {description}
        </p>
      </div>

      <div
        className={`grid grid-cols-2 gap-4 sm:flex sm:min-w-0 sm:flex-nowrap ${
          images.length <= 2 ? 'sm:justify-start sm:gap-8' : 'sm:justify-between'
        }`}
      >
        {images.map((image, index) => {
          // Figma's per-photo width is the *natural* size; flex-nowrap +
          // min-w-0 lets the row shrink every photo proportionally instead of
          // wrapping to a second line at in-between widths. --photo-ar keeps
          // the height scaling with it (design height is 303px), so the whole
          // row scales as one unit. Entries whose width isn't a plain px value
          // (the 2-up video row's calc()) keep the old fixed height.
          const naturalWidth = parseFloat(image.width)
          const hasAspect = Number.isFinite(naturalWidth)
          const mediaBoxClass = hasAspect
            ? 'h-[160px] sm:h-auto sm:aspect-[var(--photo-ar)]'
            : 'h-[160px] sm:h-[303px]'

          return (
          <div
            key={index}
            className="group/photo flex min-w-0 w-full flex-col gap-2 sm:w-[var(--photo-w)]"
            style={{
              '--photo-w': image.width,
              ...(hasAspect ? { '--photo-ar': `${naturalWidth} / 303` } : {}),
              maxWidth: '100%',
            }}
          >
            {image.video ? (
              image.link ? (
                <a href={image.link.href} target="_blank" rel="noopener" className="block w-full shrink-0">
                  <div
                    className={`w-full rounded-[8px] bg-white p-1 transition-transform duration-300 ${mediaBoxClass} ${TILT_CLASSES[index % TILT_CLASSES.length]}`}
                  >
                    <video
                      src={image.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={image.alt || (Array.isArray(image.caption) ? image.caption.join(' · ') : image.caption)}
                      className="h-full w-full rounded-[4px] object-cover"
                    />
                  </div>
                </a>
              ) : (
                <div
                  className={`w-full rounded-[8px] bg-white p-1 transition-transform duration-300 ${mediaBoxClass} ${TILT_CLASSES[index % TILT_CLASSES.length]}`}
                >
                  <video
                    src={image.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={image.alt || (Array.isArray(image.caption) ? image.caption.join(' · ') : image.caption)}
                    className="h-full w-full rounded-[4px] object-cover"
                  />
                </div>
              )
            ) : image.link ? (
              <a
                href={image.link.href}
                target="_blank"
                rel="noopener"
                className={`relative block w-full shrink-0 overflow-hidden rounded-[8px] ${mediaBoxClass}`}
              >
                <img
                  src={image.src}
                  alt={image.alt || image.caption}
                  className={`h-full w-full object-cover transition-transform duration-300 ${TILT_CLASSES[index % TILT_CLASSES.length]}`}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity duration-200 group-hover/photo:opacity-100">
                  <img src={iconArrowUpRightWhite} alt="" className="size-7" />
                  <span className="font-body text-[14px] font-medium leading-normal text-white">{image.link.label}</span>
                </div>
              </a>
            ) : (
              <img
                src={image.src}
                alt={image.alt || image.caption}
                className={`w-full rounded-[8px] object-cover transition-transform duration-300 ${mediaBoxClass} ${TILT_CLASSES[index % TILT_CLASSES.length]}`}
              />
            )}
            <div className="flex items-start justify-between gap-2">
              <p className="font-body text-[16px] leading-normal text-black opacity-50">
                {Array.isArray(image.caption) ? (
                  <>
                    {image.caption[0]}
                    <br />
                    {image.caption[1]}
                  </>
                ) : (
                  image.caption
                )}
              </p>
              {image.video && image.link && (
                <ArrowUpRight className="size-6 shrink-0 text-black opacity-50" />
              )}
            </div>
          </div>
          )
        })}
      </div>
    </section>
  )
}
