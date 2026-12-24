import { useEffect, useState } from 'react'
import ScaleWrapper from '../components/ScaleWrapper.jsx'
import SiteLogo from '../components/site/SiteLogo.jsx'
import SiteNav from '../components/site/SiteNav.jsx'
import SiteFooter from '../components/site/SiteFooter.jsx'
import SiteBackground from '../components/site/SiteBackground.jsx'
import WriteInHeading from '../components/site/WriteInHeading.jsx'
import WaveText from '../components/site/WaveText.jsx'
import WritingSection from '../components/site/WritingSection.jsx'
import FavoritesSection from '../components/site/FavoritesSection.jsx'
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
import ArrowUpRight from '../components/site/ArrowUpRight.jsx'

const cardShellClass =
  'relative flex aspect-[665/500] w-full items-center justify-center overflow-hidden rounded-[12px] border-[0.5px] border-[#ddd] bg-[#f7f4f2]'
// Softer than the first pass (was scale-[0.97]) — a 1% shrink over a slower
// duration reads as a gentle settle instead of a snap.
const thumbnailClass = 'origin-left transition-transform duration-300 ease-out group-hover:scale-[0.99]'

const FRIENDS_PHOTOS = [friendsPhoto0, friendsPhoto1, friendsPhoto2, friendsPhoto3, friendsPhoto4, friendsPhoto5]

const WRITING = [
  {
    id: 'personal-statement',
    title: 'A personal statement',
    date: '2026',
    wordCount: 99,
    body: [
      'What gets you up every morning?',
      'My favorite question to ask. Sometimes it’s creating something so magical I can\'t sleep. Sometimes it’s simply eating my favorite home cooked meal.',
      'These days, it’s curiosity. What if we host dinner parties? What if we bring our favorite people? What if we make toys? What if it’s the most unforgettable night we’ve ever had?',
      'All paths lead back to being curious! Curiosity about the people around me. Curiosity to design products I call toys. Curiosity in what fills the room with joy.',
      'It’s made me a little more of a morning person.',
    ],
  },
  {
    id: 'boredom',
    title: 'Boredom',
    date: '2026',
    wordCount: 214,
    body: [
      'The best ideas come to me in the back of the classroom mid lecture. My laptop is already playing its generic apple wallpaper while I’m doodling in my notebook. As the professor lectures about the rise of luxury brands, images form at the tip of my pen… shoes, bags, clothes, you name it. I’ve even made room to express poetry I didn’t even know existed inside me.',
      'The best part? The end of class when I stare at my notebook in awe. Like who created this because it sure wasn’t me… except, it was me. I always wondered how I could recreate this magical feeling as a creative. I realized she only came out when I was bored. That’s when my mind got permission to wander. But this version of me didn’t come out often in college. Between homework, internships, and clubs, she only came to play during lectures.',
      'But what if she played everyday? What if she played while she embraced the boredom of waiting for her food or watching paint dry? Imagine what she’d be able to create. The best ideas come to me when I allow my brain to sit through uncomfortable problems, emotions, and tension between thoughts. When I give myself enough time to be bored out of my mind.',
    ],
  },
]

const FAVORITES = [
  {
    id: 'entertainment',
    label: 'Entertainment',
    groups: [
      {
        heading: 'Books',
        items: [
          { text: 'Mastery', url: 'https://www.goodreads.com/book/show/13589182' },
          { text: 'Never Split the Difference', url: 'https://www.goodreads.com/book/show/26156469-never-split-the-difference' },
          { text: 'Growing Influence', url: 'https://www.goodreads.com/book/show/39090986' },
          { text: 'The Alchemist', url: 'https://www.goodreads.com/book/show/865' },
          {
            text: 'The Invisible Life of Addie LaRue',
            url: 'https://www.goodreads.com/book/show/50623864-the-invisible-life-of-addie-larue',
          },
        ],
      },
      {
        heading: 'Movies',
        items: [
          { text: 'Dead Poets Society', url: 'https://www.imdb.com/title/tt0097165/' },
          { text: 'Good Will Hunting', url: 'https://www.imdb.com/title/tt0119217/' },
          { text: 'Zootopia 2', url: 'https://www.imdb.com/title/tt26443597/' },
          { text: '21 Jump Street', url: 'https://www.imdb.com/title/tt1232829/' },
          { text: 'Pretty Woman', url: 'https://www.imdb.com/title/tt0100405/' },
        ],
      },
      {
        heading: 'TV',
        items: [{ text: 'White Collar', url: 'https://www.imdb.com/title/tt1358522/' }],
      },
    ],
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    groups: [
      {
        heading: 'Self care',
        items: [
          { text: "Dr. Tung's smart floss", url: 'https://www.grove.co/products/smart-floss' },
          { text: 'Marvis mint toothpaste', url: 'https://www.cultbeauty.co.uk/marvis-toothpaste-whitening-mint/13347736.html' },
          { text: '&honey hair treatment', url: 'https://www.ulta.com/brand/honey' },
          { text: 'Ole Henriksen lip treatment', url: 'https://www.sephora.com/product/pout-preserve-peptide-lip-treatment-P503878' },
          { text: 'The Ordinary exfoliating toner', url: 'https://theordinary.com/100418.html' },
        ],
      },
      {
        heading: 'Thinking tools',
        items: ['Mini sakura notebook', 'Huge whiteboard', 'Kindle'],
      },
      {
        heading: 'Apps',
        items: [
          { text: 'Claude Design', domain: 'claude.ai', url: 'https://claude.ai' },
          { text: 'Granola', domain: 'granola.ai', url: 'https://www.granola.ai' },
          { text: 'The Fork', domain: 'thefork.com', url: 'https://www.thefork.com' },
        ],
      },
      {
        heading: 'Apps of all time',
        items: [
          { text: 'Spotify', domain: 'spotify.com', url: 'https://www.spotify.com' },
          { text: 'Beli', domain: 'beliapp.com', url: 'https://www.beliapp.com' },
          { text: 'Flighty', domain: 'flightyapp.com', url: 'https://www.flightyapp.com' },
          { text: 'Google Maps', domain: 'google.com', url: 'https://maps.google.com' },
          { text: 'Claude', domain: 'claude.ai', url: 'https://claude.ai' },
        ],
      },
    ],
  },
  {
    id: 'travel-food',
    label: 'Travel/Food',
    groups: [
      {
        heading: 'Bites',
        items: [
          { text: 'Blue Whale breakfast burrito in San Diego', url: 'https://www.yelp.com/biz/blue-whale-la-jolla' },
          { text: 'Burma Superstar in San Francisco', url: 'https://www.yelp.com/biz/burma-superstar-san-francisco-2' },
          { text: 'Trattoria Zaza in Florence', url: 'https://trattoriazaza.it' },
          "São Miguel d'Alfama pastel de nata in Lisbon",
          { text: "An's Hatmakers ice cream in San Diego", url: 'https://www.yelp.com/biz/ans-hatmakers-del-mar' },
        ],
      },
      {
        heading: 'Drinks',
        items: [
          { text: 'Desouro boba tea in Irvine', url: 'https://www.yelp.com/biz/desouro-irvine-4' },
          { text: 'Rok matcha in Los Angeles', url: 'https://www.yelp.com/biz/r%C5%8Dk-coffee-and-tea-studio-city-los-angeles-4' },
          { text: 'Matsu matcha in Santa Clara', url: 'https://www.yelp.com/biz/matsu-matcha-santa-clara' },
          { text: 'Sohn in San Francisco', url: 'https://www.yelp.com/biz/s%C5%8Dhn-san-francisco' },
          { text: 'Dandelion Chocolate in San Francisco', url: 'https://www.yelp.com/biz/dandelion-chocolate-san-francisco-9' },
        ],
      },
      {
        heading: 'Nightlife',
        items: [
          { text: 'Raised by Wolves speakeasy in San Diego', url: 'https://www.yelp.com/biz/raised-by-wolves-san-diego' },
          { text: 'Jerry Thomas Speakeasy in Rome', url: 'https://www.thejerrythomasproject.it' },
          { text: 'Instant Fogas Complex club in Budapest', url: 'https://instant-fogas.com' },
          'Space club in Florence, OMG',
          'Red Garter karaoke bar in Florence',
        ],
      },
      {
        heading: 'Cities',
        items: [
          { text: 'Florence, Italy', url: 'https://en.wikipedia.org/wiki/Florence' },
          { text: 'Budapest, Hungary', url: 'https://en.wikipedia.org/wiki/Budapest' },
          { text: 'Lisbon, Portugal', url: 'https://en.wikipedia.org/wiki/Lisbon' },
          { text: 'Barcelona, Spain', url: 'https://en.wikipedia.org/wiki/Barcelona' },
          { text: 'Kyoto, Japan', url: 'https://en.wikipedia.org/wiki/Kyoto' },
        ],
      },
    ],
  },
]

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
//
// `external` adds the same right-aligned up-right arrow the MLH hackathon
// thumbnails use in SideQuestSection, marking the thumbnails that leave the
// site (Friendsgiving, Yelp) rather than opening a case study. It fades with
// the caption instead of sitting at opacity-100 like the side-quest one, since
// here the whole caption row is hidden at rest on sm+ and a lone floating
// arrow under the image would read as unrelated to it.
function ProjectCaption({ title, subtitle, external = false }) {
  return (
    <div className="mt-3 flex items-baseline justify-between gap-4 font-body text-[16px] leading-normal text-black opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="font-semibold">{title}</p>
        <p>{subtitle}</p>
      </div>
      {external && <ArrowUpRight className="size-6 shrink-0 self-center" />}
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

          <div className="relative mt-[128px] flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-left">
              <WriteInHeading
                text="michelle feng"
                className="font-display text-[50px] font-bold leading-normal text-black"
              />
              <p className="whitespace-nowrap font-body text-[24px] leading-normal text-black">
                product <WaveText className="font-accent text-[24px] font-normal italic">design</WaveText> brain,{' '}
                <WaveText className="font-accent text-[24px] font-normal italic">host</WaveText> heart
              </p>
            </div>

            <svg
              viewBox="0 0 25 25"
              fill="none"
              className="size-6 shrink-0 text-black/30"
              aria-hidden
            >
              <path
                d="M11.7083 7.29167L12.5 8.33333L13.2917 7.29167C14.2083 6.08333 15.5625 5.20833 17.1875 5.20833C19.7813 5.20833 21.875 7.30208 21.875 9.89583C21.875 10.8646 21.5833 11.7604 21.0833 12.5C20.2396 13.7604 12.5 21.875 12.5 21.875C12.5 21.875 4.76042 13.7604 3.91667 12.5C3.41667 11.7604 3.125 10.8646 3.125 9.89583C3.125 7.30208 5.21875 5.20833 7.8125 5.20833C9.4375 5.20833 10.7917 6.08333 11.7083 7.29167Z"
                stroke="currentColor"
                strokeWidth="2.08333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <hr className="mt-6 border-t-[0.5px] border-[#ddd]" />
        </div>

        <div className="relative mx-auto mt-12 max-w-[1500px] px-6 xl:px-[70px]">
          <div className="grid grid-cols-1 gap-x-6 gap-y-[34px] sm:grid-cols-2">
            <Reveal delay={0}>
              <a
                href="https://www.figma.com/proto/jKrZcZ03m3tnlzwJcmhTEc/michelle-feng---work-sample?node-id=1-4&viewport=110%2C229%2C0.08&t=y76OAzcOsCyQgZ7A-1&scaling=contain&content-scaling=fixed&page-id=0%3A1"
                target="_blank"
                rel="noopener"
                data-cursor="case-study"
                className="group flex min-w-0 flex-col"
              >
                <div className={`${cardShellClass} ${thumbnailClass}`}>
                  <BannerCarousel photos={FRIENDS_PHOTOS} />
                </div>
                <ProjectCaption title="Friendsgiving for builders in SF" subtitle="2026" external />
              </a>
            </Reveal>

            <Reveal delay={100}>
              <a
                href="https://www.yelp.com/biz/yelp-community-event-uno-dos-tacos-san-francisco?sort_by=date_desc"
                target="_blank"
                rel="noopener"
                data-cursor="case-study"
                className="group flex min-w-0 flex-col"
              >
                <div className={`${cardShellClass} ${thumbnailClass}`}>
                  <img src={yelpPhoto} alt="" className="absolute inset-0 size-full object-cover" />
                </div>
                <ProjectCaption title="Building Yelp’s SF Community" subtitle="Yelp · 2026" external />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="relative mx-auto max-w-[1500px] px-6 pb-[100px] xl:px-[70px]">
          <div className="mt-[100px] flex flex-col gap-[34px]">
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

          <Reveal className="mt-[100px] flex flex-wrap items-start gap-x-[27px] gap-y-4">
            <div className="hidden w-[154px] shrink-0 sm:block">
              <span className="font-body text-[16px] leading-normal tracking-[0.32px] text-black/50">Thoughts</span>
            </div>
            <div className="grid min-w-0 flex-1 basis-full grid-cols-1 gap-x-6 gap-y-[34px] sm:basis-0 sm:grid-cols-[2fr_1fr]">
              <WritingSection entries={WRITING} />
              <FavoritesSection categories={FAVORITES} />
            </div>
          </Reveal>
        </div>

        <SiteFooter />
      </div>
    </ScaleWrapper>
  )
}
