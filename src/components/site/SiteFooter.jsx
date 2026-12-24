import iconMail from '../../assets/site/icon-mail.svg'
import iconLinkedin from '../../assets/site/icon-linkedin.svg'
import iconLinkedinColor from '../../assets/site/icon-linkedin-color.svg'
import iconInstagram from '../../assets/site/icon-instagram-fill.svg'
import iconInstagramColor from '../../assets/site/icon-instagram-color.svg'
import iconTwitter from '../../assets/site/icon-twitter-fill.svg'
import WriteInHeading from './WriteInHeading.jsx'
import Webring from './Webring.jsx'

// Figma node 430:5334/5547 ("footer portfolio 2026", portfolio-2026 iteration
// 9/10 redesign) — identical across Home/Studio/About, so it's a shared component.
// 3 social icons per that node, now LinkedIn/Instagram/X (Instagram took
// Substack's slot).
// The X mark's source SVG has no built-in padding (its viewBox tightly bounds
// the glyph), while LinkedIn's and Substack's glyphs sit inside a padded
// 24x24 grid — at a shared size-6, X reads noticeably bigger/bolder than the
// other two. Sized down (and left to its own aspect ratio via h-auto) so its
// visual ink roughly matches its neighbors' ink size instead of their shared box.
// hoverIcon is each platform's real brand color, swapped in on hover — X has
// none since its brand color already is black, so hovering it just fades from
// the muted rest-state opacity up to full solid black. Instagram's "real brand
// color" is its gradient rather than a flat value, so its hover icon carries
// one; the filled (mdi) glyph is used here rather than the outline
// icon-instagram.svg the Studio page uses, which would read lighter than its
// solid-fill neighbors at this size.
const SOCIALS = [
  { icon: iconLinkedin, hoverIcon: iconLinkedinColor, href: 'https://www.linkedin.com/in/missmichfeng/', label: 'LinkedIn', className: 'size-6' },
  { icon: iconInstagram, hoverIcon: iconInstagramColor, href: 'https://www.instagram.com/missmichfeng/', label: 'Instagram', className: 'size-6' },
  { icon: iconTwitter, hoverIcon: null, href: 'https://x.com/missmichfeng', label: 'X (Twitter)', className: 'h-[15px] w-auto' },
]

// Mobile-only: a mail icon stands in for the "Want to work together?"/email
// text, which is dropped on mobile in favor of putting the mailto link
// directly in the icon row.
const MOBILE_SOCIALS = [
  { icon: iconMail, hoverIcon: null, href: 'mailto:michellefeng153@gmail.com', label: 'Email', className: 'size-6' },
  ...SOCIALS,
]

function SocialLink({ social }) {
  const isMailto = social.href.startsWith('mailto:')
  return (
    <a
      href={social.href}
      aria-label={social.label}
      target={isMailto ? undefined : '_blank'}
      rel={isMailto ? undefined : 'noopener'}
      className="group/social relative block opacity-50 transition-opacity duration-200 hover:opacity-100"
    >
      <img src={social.icon} alt="" className={`${social.className} ${social.hoverIcon ? 'group-hover/social:opacity-0' : ''} transition-opacity duration-200`} />
      {social.hoverIcon && (
        <img
          src={social.hoverIcon}
          alt=""
          className={`${social.className} absolute inset-0 opacity-0 transition-opacity duration-200 group-hover/social:opacity-100`}
        />
      )}
    </a>
  )
}

function NameAndNav() {
  return (
    <div className="flex flex-col items-start gap-1">
      <WriteInHeading
        text="michelle feng"
        as="p"
        startOnVisible
        className="font-display text-[24px] font-bold leading-normal tracking-[0.1px] text-black"
      />
      <nav className="flex items-center gap-2 font-body text-[16px] leading-normal tracking-[0.1px]">
        <a href="/" className="text-black/50 transition-colors hover:text-black">
          work
        </a>
        <a href="/studio/" className="text-black/50 transition-colors hover:text-black">
          studio
        </a>
        <a href="/about/" className="text-black/50 transition-colors hover:text-black">
          about
        </a>
      </nav>
    </div>
  )
}

export default function SiteFooter() {
  return (
    <footer
      data-name="footer portfolio 2026"
      className="border-t-[0.5px] border-[#ddd] bg-white px-6 py-10 sm:px-[70px] sm:py-[52px]"
    >
      {/* Mobile-only layout: name/nav + icon row (mail, LinkedIn, Substack, X)
          share one line, icons right-aligned. The "Want to work together?"/
          email text is dropped entirely on mobile — the mailto link lives in
          the icon row instead. The webring badge gets its own centered line
          below rather than being dropped like the hearts were: the ring's
          whole point is that visitors can step through it, and a phone is
          where plenty of them will be. */}
      <div className="flex flex-col gap-6 sm:hidden">
        <div className="flex w-full items-start justify-between gap-4 text-left">
          <NameAndNav />
          <div className="flex items-center gap-4">
            {MOBILE_SOCIALS.map((social) => (
              <SocialLink key={social.label} social={social} />
            ))}
          </div>
        </div>
        <Webring className="self-center" />
      </div>

      {/* Desktop layout — unchanged. */}
      <div className="hidden sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-6">
        <NameAndNav />

        {/* The two heart icons that used to sit here are now the Mount Tam
            Webring badge, in the same brand brown. No fixed box: the badge
            sizes itself from --webring-size, and the copyright line that used
            to share this slot now lives in the social row on the right. */}
        <Webring className="justify-self-center" />

        <div className="flex flex-col items-end gap-4">
          <div className="flex flex-col items-end gap-1 text-right font-body text-[16px] leading-normal tracking-[0.1px] text-black">
            <p className="opacity-50">Want to work together?</p>
            <a href="mailto:michellefeng153@gmail.com">michellefeng153@gmail.com</a>
          </div>
          {/* Copyright closes the social row, to the right of the X icon,
              muted to match "Want to work together?" above it. ml-1 on top of
              the row's gap-4 so it reads as a line beside the icons rather
              than a fourth item in the set. */}
          <div className="flex items-center gap-4">
            {SOCIALS.map((social) => (
              <SocialLink key={social.label} social={social} />
            ))}
            <p className="ml-1 whitespace-nowrap font-body text-[16px] leading-normal tracking-[0.1px] text-black opacity-50">
              © 2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
