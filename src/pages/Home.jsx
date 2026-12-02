import { useEffect, useState } from 'react'
import ScaleWrapper from '../components/ScaleWrapper.jsx'
import SiteLogo from '../components/site/SiteLogo.jsx'
import SiteNav from '../components/site/SiteNav.jsx'
import SiteFooter from '../components/site/SiteFooter.jsx'
import SiteBackground from '../components/site/SiteBackground.jsx'
import WriteInHeading from '../components/site/WriteInHeading.jsx'
import WaveText from '../components/site/WaveText.jsx'
import Reveal from '../components/site/Reveal.jsx'
import planitTeaser from '../assets/home/planitvidd.mp4'
import capitalOneTeaser from '../assets/home/cap1vidd.mp4'
import friendsPhoto0 from '../assets/home/friends-web.jpg'
import friendsPhoto1 from '../assets/home/friends1-web.jpg'
import friendsPhoto2 from '../assets/home/friends2-web.jpg'
import friendsPhoto3 from '../assets/home/friends3-web.jpg'
import friendsPhoto4 from '../assets/home/friends4-web.jpg'
import friendsPhoto5 from '../assets/home/friends5-web.jpg'
import yelpPhoto from '../assets/home/yelp-web.jpg'
import rubyPhoto from '../assets/home/ruby-web.jpg'

const cardShellClass =
  'relative flex aspect-[665/500] w-full items-center justify-center overflow-hidden rounded-[12px] border-[0.5px] border-[#ddd] bg-[#f7f4f2]'
// Softer than the first pass (was scale-[0.97]) — a 1% shrink over a slower
// duration reads as a gentle settle instead of a snap.
const thumbnailClass = 'origin-left transition-transform duration-300 ease-out group-hover:scale-[0.99]'

const FRIENDS_PHOTOS = [friendsPhoto0, friendsPhoto1, friendsPhoto2, friendsPhoto3, friendsPhoto4, friendsPhoto5]

// Cycles through the Friendsgiving photos, one every 800ms.
function BannerCarousel({ photos, intervalMs = 800 }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % photos.length), intervalMs)
    return () => clearInterval(id)
  }, [photos.length, intervalMs])

  return <img src={photos[index]} alt="" className="absolute inset-0 size-full object-cover" />
}

// Figma nodes 430:5535-5546 — title (semibold) + "Org · Year" (regular) inline,
// replacing the old stacked two-line caption. Hover-only on sm+ (both halves
// fade in together on thumbnail hover), but shown at rest below sm — touch
// devices have no hover state to reveal it otherwise.
function ProjectCaption({ title, subtitle }) {
  return (
    <div className="mt-3 flex items-baseline justify-between gap-4">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-body text-[16px] leading-normal text-black opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
        <p className="font-semibold">{title}</p>
        <p>{subtitle}</p>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <ScaleWrapper center>
      <div className="relative bg-white min-h-screen">
        <SiteBackground />

        <div className="relative mx-auto max-w-[1500px] px-6 pt-[32px] xl:px-[70px]">
          <div className="relative grid grid-cols-[1fr_auto_1fr] items-center">
            <SiteLogo />
            <div className="justify-self-center">
              <SiteNav active="work" />
            </div>
          </div>

          <div className="relative mt-[128px] flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="flex flex-col items-start gap-1 text-left">
              <WriteInHeading
                text="michelle feng"
                className="font-display text-[50px] font-bold leading-normal text-black"
              />
              <p className="relative -top-1 font-body text-[24px] font-light leading-normal text-black">
                is a <span className="underline">technical</span>{' '}
                <WaveText className="font-accent text-[24px] font-normal italic">experience designer</WaveText>
              </p>
            </div>
            <p className="relative -top-1 max-w-[280px] text-right font-body text-[16px] leading-normal text-black/50">
              Product designer brain,
              <br />
              Event planner hands
            </p>
          </div>
        </div>

        <div className="relative mx-auto mt-4 max-w-[1500px] px-6 xl:px-[70px]">
          <Reveal>
            <div className="group flex min-w-0 flex-col">
              <div className="relative aspect-[1500/700] w-full overflow-hidden rounded-[12px] border-[0.5px] border-[#ddd] bg-[#f7f4f2]">
                <BannerCarousel photos={FRIENDS_PHOTOS} />
              </div>
              <ProjectCaption title="Friendsgiving for builders in SF" subtitle="2026" />
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto max-w-[1500px] px-6 pb-[100px] xl:px-[70px]">
          <div className="mt-16 flex flex-col gap-[34px]">
            {/* Each row owns a static label beside it — no shared sticky nav,
                so "Event design" stays with the top row and "Product design"
                stays with the bottom row as the page scrolls. */}
            <div className="flex flex-wrap items-start gap-x-[27px] gap-y-4">
              <div className="hidden w-[154px] shrink-0 sm:block">
                <span className="font-body text-[16px] leading-normal tracking-[0.32px] text-black/50">
                  Event design
                </span>
              </div>

              <div id="event-design" className="grid min-w-0 flex-1 basis-full grid-cols-1 gap-x-6 gap-y-[34px] sm:basis-0 sm:grid-cols-2">
                <Reveal delay={0}>
                  <div className="group flex min-w-0 flex-col">
                    <div className={cardShellClass}>
                      <img src={yelpPhoto} alt="" className="absolute inset-0 size-full object-cover" />
                    </div>
                    <ProjectCaption title="Building Yelp’s SF Community" subtitle="Yelp · 2026" />
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <div className="group flex min-w-0 flex-col">
                    <div className={cardShellClass}>
                      <img src={rubyPhoto} alt="" className="absolute inset-0 size-full object-cover" />
                    </div>
                    <ProjectCaption title="Team surprise send off dinner" subtitle="2026" />
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="flex flex-wrap items-start gap-x-[27px] gap-y-4">
              <div className="hidden w-[154px] shrink-0 sm:block">
                <span className="font-body text-[16px] leading-normal tracking-[0.32px] text-black/50">
                  Product design
                </span>
              </div>

              <div id="product-design" className="grid min-w-0 flex-1 basis-full grid-cols-1 gap-x-6 gap-y-[34px] sm:basis-0 sm:grid-cols-2">
                <Reveal delay={0}>
                  <a href="/planit/" data-cursor="case-study" className="group flex min-w-0 flex-col">
                    <div className={`${cardShellClass} ${thumbnailClass}`}>
                      <video
                        src={planitTeaser}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-label="PlanIT overview and itinerary screens"
                        className="absolute inset-0 size-full object-cover"
                      />
                    </div>
                    <ProjectCaption title="PlanIT makes trip planner simpler" subtitle="PlanIT · 2026" />
                  </a>
                </Reveal>

                <Reveal delay={100}>
                  <a href="/capital-one/" data-cursor="case-study" className="group flex min-w-0 flex-col">
                    <div className={`${cardShellClass} ${thumbnailClass}`}>
                      <video
                        src={capitalOneTeaser}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-label="Capital One credit card teaser"
                        className="absolute inset-0 size-full object-cover"
                      />
                    </div>
                    <ProjectCaption title="Funding Component clarifies deposits for customers" subtitle="Capital One · 2025" />
                  </a>
                </Reveal>
              </div>
            </div>
          </div>
        </div>

        <SiteFooter />
      </div>
    </ScaleWrapper>
  )
}
