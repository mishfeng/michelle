import ScaleWrapper from '../components/ScaleWrapper.jsx'
import PageHeader from '../components/site/PageHeader.jsx'
import SiteFooter from '../components/site/SiteFooter.jsx'
import SiteBackground from '../components/site/SiteBackground.jsx'
import WaveText from '../components/site/WaveText.jsx'
import AboutJumpNav from '../components/site/AboutJumpNav.jsx'
import ExperienceEntry from '../components/site/ExperienceEntry.jsx'
import PhilosophyCard from '../components/site/PhilosophyCard.jsx'
import SideQuestSection from '../components/site/SideQuestSection.jsx'
import WritingSection from '../components/site/WritingSection.jsx'
import Reveal from '../components/site/Reveal.jsx'
import aboutPhoto from '../assets/site/about-photo.jpeg'
import iconLinkedin from '../assets/site/icon-linkedin.svg'
import iconMail from '../assets/site/icon-mail.svg'

import logoYelp from '../assets/about/logo-yelp.svg'
import logoCapitalOne from '../assets/about/logo-capital-one.png'
import logoHackdavis from '../assets/about/logo-hackdavis.png'
import logoAdobe from '../assets/about/logo-adobe.png'
import logoDesignInteractive from '../assets/about/logo-design-interactive.png'

import iconMapArtGallery from '../assets/about/icon-map-art-gallery.svg'
import iconAppleFilled from '../assets/about/icon-apple-filled.svg'
import iconRobot from '../assets/about/icon-robot.svg'

import linkedin1 from '../assets/about/linkedin-1-visited-office.jpg'
import linkedin2 from '../assets/about/des.jpeg'
import linkedin3 from '../assets/about/linkedin-3-chloe-shih.jpg'
import linkedin4 from '../assets/about/linkedin-4-hackathon-workshop.jpg'

import florence1 from '../assets/about/florence-1-oil-painting.jpg'
import florence2 from '../assets/about/florence-2-abroad-friends.jpg'
import florence3 from '../assets/about/florence-3-palazzo-pitti.jpg'
import florence4 from '../assets/about/florence-4-pasta-making.jpg'

import remiTeaser from '../assets/home/remividd.mp4'
import watchfulTeaser from '../assets/home/watchfulvidd.mp4'

import teaching1 from '../assets/about/teaching-1-my-students.jpg'
import teaching2 from '../assets/about/teaching-2-ice-breaker.jpg'
import teaching3 from '../assets/about/teaching-3-presentation-runthrough.jpg'
import teaching4 from '../assets/about/teaching-4-tote-bag-design.jpg'

const captionClass =
  'mt-4 pl-4 font-body text-[16px] leading-normal tracking-[0.1px] text-black opacity-0 transition-opacity duration-200 group-hover:opacity-50'

const sectionHeadingClass = 'font-body text-[24px] font-medium leading-normal tracking-[0.1px] text-black'
const sectionSubtitleClass = 'font-body text-[16px] leading-normal tracking-[0.1px] text-black'

// Ported from Figma "portfolio-2026" file, node 308:114 ("home about page") —
// the Experience/Philosophy/Side Quests sections below the bio, plus the
// Experience/Philosophy/Side quests jump rail. Every photo, logo, and icon
// below is a real asset pulled from that Figma file (see src/assets/about/),
// not a placeholder — the "View here" hrefs are the one thing Figma has no
// URL for, and stay as "#" until real links are supplied.
const JUMP_ITEMS = [
  { label: 'Experience', targetId: 'experience' },
  { label: 'Philosophy', targetId: 'philosophy' },
  {
    label: 'Side quests',
    targetId: 'side-quests',
    children: [
      { label: 'Linkedin Creator', targetId: 'linkedin-creator' },
      { label: 'Designer in Italy', targetId: 'florence' },
      { label: 'MLH 12x Hacker', targetId: 'mlh-12x-hacker' },
      { label: 'HS Teacher', targetId: 'teaching' },
    ],
  },
  { label: 'Writing', targetId: 'writing' },
]

const EXPERIENCE = [
  { logo: logoYelp, logoAlt: 'Yelp', role: 'Community Experience', company: 'Yelp', year: '2026' },
  { logo: logoCapitalOne, logoAlt: 'Capital One', role: 'Product Design Intern', company: 'Capital One', year: '2025' },
  { logo: logoHackdavis, logoAlt: 'HackDavis', role: 'Product Designer', company: 'HackDavis', year: '2025' },
  { logo: logoAdobe, logoAlt: 'Adobe', role: 'Product Ambassador', company: 'Adobe', year: '2025' },
  {
    logo: logoDesignInteractive,
    logoAlt: 'Design Interactive',
    role: 'UI/UX Design Intern',
    company: 'Design Interactive',
    year: '2023',
  },
]

const PHILOSOPHY = [
  'Character is who you are when no one is watching.',
  "There's opportunity everywhere.",
  'Magic begins when curiosity follows inclination.',
]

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
]

const SIDE_QUESTS = [
  {
    id: 'linkedin-creator',
    icon: iconLinkedin,
    iconSize: 40,
    title: 'LinkedIn Creator',
    viewHereHref: 'https://www.linkedin.com/in/missmichfeng/',
    dateRange: '2023 - Present',
    description:
      'Helping non-technical majors (like myself) break into tech through posting my career journey, event recaps, and my work. Proud to be inspiring over 12,000 product builders alike.',
    images: [
      { src: linkedin1, caption: 'Visited the LinkedIn office', width: '253px' },
      {
        src: linkedin2,
        caption: 'Lectured to 300 college students',
        width: '254px',
        link: { href: 'https://youtu.be/J309mHNTwD0', label: 'view video' },
      },
      { src: linkedin3, caption: 'Met my role model, Chloe Shih', width: '253px' },
      { src: linkedin4, caption: 'Led "Hackathon 101" workshop', width: '254px' },
    ],
  },
  {
    id: 'florence',
    icon: iconMapArtGallery,
    iconSize: 32,
    title: 'Designer in Florence, Italy',
    viewHereHref: 'https://docs.google.com/document/d/1oLrB7DXtLD5Qwqym-H0ST1gty7z0Ut1Y6M1ibJ0Jo70/edit?tab=t.0',
    dateRange: '2026',
    description:
      'Still surreal, learning from renowned artists in the birthplace of Renaissance art. Grateful to have had the opportunity to immerse myself in the Florentine lifestyle for a season.',
    images: [
      { src: florence1, caption: 'Oil painting our own references', width: '253px' },
      { src: florence2, caption: 'Abroad friends', width: '254px' },
      { src: florence3, caption: 'Palazzo Pitti', width: '253px' },
      { src: florence4, caption: 'Pasta making class', width: '254px' },
    ],
  },
  {
    id: 'mlh-12x-hacker',
    icon: iconRobot,
    iconSize: 32,
    title: 'MLH 12x Hacker',
    viewHereHref: 'https://top.mlh.com/2025/profiles/michelle-feng',
    dateRange: '2023 - 2025',
    description:
      'Discovered my love for technology through weekends of building with fellow enthusiasts. Strengthened my belief that anything is learnable, even in a weekend.',
    images: [
      {
        video: remiTeaser,
        caption: ["REMI helps people with Alzheimer's disease", 'SF Hacks 3x Prize Winner'],
        width: 'calc(50% - 16px)',
        link: { href: 'https://devpost.com/software/remi-ft132o' },
      },
      {
        video: watchfulTeaser,
        caption: ['Watchful.AI 24/7 protection against shootings', 'UPenn 2x Prize Winner'],
        width: 'calc(50% - 16px)',
        link: { href: 'https://devpost.com/software/watchful-ai-u5id0v' },
      },
    ],
  },
  {
    id: 'teaching',
    icon: iconAppleFilled,
    iconSize: 28,
    title: 'High School Teacher',
    viewHereHref: 'https://youtu.be/aa4rT_PS7ks',
    dateRange: '2023 - 24',
    description:
      "As the oldest sister, I've always found a sense of purpose teaching people new concepts. Spending my summers teaching younger students business and technology is quite rejuvenating to me.",
    images: [
      { src: teaching1, caption: 'My students!', width: '358px' },
      { src: teaching2, caption: 'Ice breaker', width: '198px' },
      { src: teaching3, caption: 'Pre-presentation runthrough', width: '254px' },
      { src: teaching4, caption: 'Tote bag design', width: '201px' },
    ],
  },
]

// Ported from Figma "case-studies-2026" file, frame "about page" (node 55:4361).
// Shares PageHeader/SiteFooter with Home.jsx/Studio.jsx — same page shell,
// a bio instead of the project grid below the header ("portfolio-2026"
// iteration 9/10 redesign, node 430:5371 — the "about me" header replaces the
// old video hero + name/tagline block; everything below is unchanged).
export default function About() {
  return (
    <ScaleWrapper center>
      <div className="relative bg-white min-h-screen">
        <SiteBackground />

        <div className="relative mx-auto max-w-[1500px] px-6 pt-[32px] pb-20 xl:px-[70px]">
          <PageHeader
            active="about"
            title="about me"
            subtitle={
              <>
                a <WaveText className="font-accent text-[24px] font-normal italic underline">designer</WaveText> and{' '}
                <WaveText className="font-body font-medium text-[24px]">storyteller</WaveText>
              </>
            }
            caption="welcome to my world"
          />

          <div className="mt-[41px] flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-[52px]">
            <AboutJumpNav items={JUMP_ITEMS} />

            <div className="flex min-w-0 flex-1 flex-col gap-[100px]">
              <Reveal className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-[60px]">
                <div className="group w-full max-w-[462px] shrink-0 sm:w-[401px]">
                  <img
                    src={aboutPhoto}
                    alt="Michelle smiling in front of a coastal cliffside village"
                    className="aspect-[451/319] w-full -rotate-[1.94deg] rounded-[8px] border-[0.5px] border-[#ddd] object-cover transition-transform duration-300 group-hover:rotate-[0.5deg]"
                  />
                  <p className={captionClass}>cinque terre, my happy place</p>
                </div>

                <div className="min-w-0 flex-1 sm:max-w-[579px]">
                  <h2 className="font-body text-[24px] font-medium leading-normal tracking-[0.1px] text-black">
                    Hey, I&apos;m Michelle!
                  </h2>
                  <div className="mt-[19px] flex flex-col gap-4 font-body text-[16px] leading-normal tracking-[0.1px] text-black">
                    <p>
                      I lead with curiosity and follow with my heart. I believe all of us have something
                      that makes our hearts twirl, and designing seamless experiences for people makes
                      mine do somersaults.
                    </p>
                    <p>
                      In my past life, I&apos;ve explored interfaces at Capital One and studied design
                      in Florence, Italy and Davis, CA. Previously, I competed in 12 hackathons, hosted 2
                      hackathons, taught 50 high schoolers in tech and business, and cultivated a linkedIn
                      community of 12,000 product builders. Currently, growing Yelp&apos;s SF
                      community!
                    </p>
                    <p className="flex items-center gap-3">
                      Building cool stuff? Let&apos;s chat :)
                      <a href="https://www.linkedin.com/in/missmichfeng/" target="_blank" rel="noopener" aria-label="LinkedIn">
                        <img src={iconLinkedin} alt="" className="size-5 opacity-50 transition-opacity hover:opacity-100" />
                      </a>
                      <a href="mailto:michellefeng153@gmail.com" aria-label="Email">
                        <img src={iconMail} alt="" className="size-5 opacity-50 transition-opacity hover:opacity-100" />
                      </a>
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal as="section" id="experience" className="flex flex-col gap-6">
                <h2 className={sectionHeadingClass}>Experience</h2>
                {/* 2-up grid on mobile (first two side by side, last two side by
                    side under them) — sm+ becomes a single scrollable row:
                    exactly 4 fixed-width (252px) cards fit in view, any beyond
                    that scroll into view horizontally instead of wrapping to a
                    second row. */}
                <div className="grid grid-cols-2 gap-4 sm:flex sm:gap-6 sm:overflow-x-auto sm:pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {EXPERIENCE.map((entry) => (
                    <ExperienceEntry key={entry.company} {...entry} />
                  ))}
                </div>
              </Reveal>

              <Reveal as="section" id="philosophy" className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h2 className={sectionHeadingClass}>Philosophy</h2>
                  <p className={sectionSubtitleClass}>What gets me up in the morning</p>
                </div>
                {/* Full-width stacked on mobile — the sm:flex-wrap version below
                    used flex-1 with no basis, which on a narrow viewport squeezed
                    all three cards onto one cramped row instead of wrapping. */}
                <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap">
                  {PHILOSOPHY.map((quote) => (
                    <PhilosophyCard key={quote}>{quote}</PhilosophyCard>
                  ))}
                </div>
              </Reveal>

              <Reveal as="section" id="side-quests" className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h2 className={sectionHeadingClass}>Side quests</h2>
                  <p className={sectionSubtitleClass}>Cheers to all the evening and weekend crafts!</p>
                </div>
                <div className="flex flex-col gap-10">
                  {SIDE_QUESTS.map((quest) => (
                    <SideQuestSection key={quest.id} {...quest} />
                  ))}
                </div>
              </Reveal>

              <Reveal as="section" id="writing" className="flex flex-col gap-6">
                <h2 className={sectionHeadingClass}>Writing</h2>
                <WritingSection entries={WRITING} />
              </Reveal>
            </div>
          </div>
        </div>

        <SiteFooter />
      </div>
    </ScaleWrapper>
  )
}
