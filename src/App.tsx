import { useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const chapters = [
  { id: 'intro', title: 'The intro', line: 'Hey, I’m Haris. Pick a stop and I’ll show you around.' },
  { id: 'work', title: 'The work', line: 'I’ve designed rides, bookings, and bids. The less confusing, the better.' },
  { id: 'about', title: 'My experience', line: 'From tourism to ride-hailing. Apparently I like things that move.' },
  { id: 'contact', title: 'Say hello', line: 'Tell me what you’re making. Half-formed ideas welcome.' },
] as const

const projects = [
  { title: 'Riden', describe: 'Ride-hailing apps for passengers and drivers.', scope: 'I designed the passenger and driver journeys across onboarding, booking, payments, live tracking, and trip management. I built reusable UI components and worked with developers to get the designs ready for production.', image: 'https://framerusercontent.com/images/kXiV7a1yHF4Z9Q2N3GPkWpmpdk.png?scale-down-to=1024', link: 'https://harismehmood.framer.website/work/riden' },
  { title: 'Wolfin', describe: 'A bid-based marketplace for finding local professionals.', scope: 'At Tecveq, I designed flows for service requests, bidding, booking, messaging, and provider profiles. The aim was to make it easier for customers and providers to coordinate a job.', image: '', link: '' },
  { title: 'AAN Tourism', describe: 'A website redesign for a travel and tourism business.', scope: 'This web redesign comes from my time as a UI/UX Designer at AAN Tourism. The original portfolio has the visual walkthrough.', image: 'https://framerusercontent.com/images/xDQOnNZO7OkeIyhqA3rRCvhe4w.png', link: 'https://harismehmood.framer.website/work/aan-tourism' },
]

const roles = [
  { title: 'Product Designer', company: 'Riden Tech', dates: 'Mar–Jul 2026', summary: 'Designed mobile and web workflows for passengers and drivers, refined navigation and booking, and worked with developers and stakeholders to prepare designs for production.' },
  { title: 'Lead Designer', company: 'Tecveq', dates: 'Jan–Apr 2026', summary: 'Designed screens and flows for Wolfin and created campaign visuals and digital assets for clients.' },
  { title: 'UI/UX Designer', company: 'AAN Tourism', dates: 'Feb 2025–Jan 2026', summary: '' },
]

const email = 'harrissabir337@gmail.com'
const linkedin = 'https://www.linkedin.com/in/haris-mehmood-designer/'

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M3 12h17m-7-7 7 7-7 7" />,
    diagonal: <path d="M5 19 19 5M6 5h13v13" />,
    down: <path d="M12 3v17m-7-7 7 7 7-7" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Haris({ small = false }: { small?: boolean }) {
  const prefix = useId()
  return (
    <svg viewBox={small ? '176 14 105 114' : '0 0 425 478'} className="block h-auto w-full" aria-hidden="true" fill="none">
      <defs>
        <pattern id={`${prefix}-dot`} width="4.3" height="4.3" patternUnits="userSpaceOnUse"><circle cx="1.1" cy="1.1" r=".8" fill="currentColor"/><circle cx="3.2" cy="3.25" r=".45" fill="currentColor"/></pattern>
        <pattern id={`${prefix}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><path d="M1 0v5" stroke="currentColor" strokeWidth="1.1"/></pattern>
      </defs>
      <g stroke="currentColor" strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M94 446c55-9 177-11 246-2 49 7-14 15-93 16-72 1-173-5-153-14Z" fill={`url(#${prefix}-dot)`} stroke="none" />
        {/* Straight-leg trousers and low-profile terrace sneakers */}
        <path d="M184 265c-5 34-8 60-10 88l-6 69c12 7 28 7 43 2l16-75 12-37 9 47 8 67c16 7 29 4 43-2l-2-80-8-76Z" fill="var(--color-paper)"/>
        <path d="M194 270c-1 27-13 98-15 118l-5 34 9 3 17-4 19-92 16-20-12-19 11-21Zm52 20 9 62 5 70 11 5 15-2-10-73 1-65Z" fill={`url(#${prefix}-dot)`} stroke="none"/>
        <path d="M181 419c7 1 14 2 27-1m48 1c10 2 24 2 39-2m-64-109 8 4 9-34m-41 6c-2 15-10 25-26 30m-2 47 8-8m105 19-7-9m-21 51 6 4" strokeWidth="1.45"/>
        <path d="M172 422c-7 1-14 7-20 10-8 3-22 3-28 7-4 3-3 9 4 10 21 3 54 3 80-4l2-20c-11 5-26 3-38-3Z" fill="var(--color-paper)"/>
        <path d="M124 442c26 6 57 1 82-3m-50-8 8 7m1-11 9 8m-1-10 10 8m-44 2c6 1 10 4 12 9" strokeWidth="1.45"/>
        <path d="M256 425v19c16 6 50 7 76 4 9-1 10-8 1-11-13-5-26-4-34-14-15 5-31 6-43 2Z" fill="var(--color-paper)"/>
        <path d="M259 438c23 7 54 8 77 4m-46-16-8 9m16-8-9 9m16-6-8 8m22-4c-5 2-9 7-9 10" strokeWidth="1.45"/>
        <path d="m181 434 9-5 4 1-7 6m7-1 7-6 3 1-5 5m64-5 5 1 7 7-5-1m4-7 4 1 8 8-5-1" fill="currentColor" strokeWidth="1"/>
        {/* Waving arm and hand */}
        <path d="M164 164c-17 8-29 38-38 39-8 1-17-14-27-35l-8-18c3-8 6-15 6-23 0-5-5-6-8-1l-6 9-6-10-5-25c-1-6-7-6-7 1l1 22-12-25c-3-7-10-4-7 2l9 26-15-18c-5-5-10-1-6 5l13 20-12-8c-6-4-9 2-5 6l17 16c4 5 12 11 19 13 10 34 23 66 40 73 20 9 46-13 67-40Z" fill="var(--color-paper)"/>
        <path d="M47 139c13 7 23 8 28 4m-7 8c0-7 5-14 12-15m-5 24c10 28 22 62 39 64 10 2 24-8 35-21l-7-10c-6 7-10 12-16 13-10 1-21-21-29-41l-7-16" fill={`url(#${prefix}-dot)`} strokeWidth="1.15"/>
        <path d="M27 101c-4-11-3-16 0-23m10 14c-2-8-1-12 1-17m62 45c6-5 8-10 8-15" strokeWidth="1.5"/>
        {/* Pocket-side arm */}
        <path d="M288 176c14 10 25 30 27 49 2 17-6 39-18 60-4 9-9 18-18 18l-11-6c-3-3 1-9 4-14l8-11 9-44-12-34Z" fill="var(--color-paper)"/>
        <path d="M305 198c9 21 8 43-12 77l-9 18-7 4 3-12 14-21 5-40-12-23Z" fill={`url(#${prefix}-dot)`} stroke="none"/>
        <path d="m273 293 7-9m0 14 7-11" strokeWidth="1.25"/>
        {/* Polo */}
        <path d="M211 139c-18 3-39 11-54 23-11 9-20 24-25 31 7 12 20 19 32 22l13-18 1 47-1 32c40 13 80 10 118-1l-6-39-1-33 7 12c12-3 21-11 24-22-7-16-22-34-32-41-9-6-28-13-42-15Z" fill="currentColor"/>
        <path d="M211 139c-18 3-39 11-54 23-11 9-20 24-25 31 7 12 20 19 32 22l13-18 1 47-1 32c40 13 80 10 118-1l-6-39-1-33 7 12c12-3 21-11 24-22-7-16-22-34-32-41-9-6-28-13-42-15Z" fill={`url(#${prefix}-hatch)`}/>
        <g stroke="var(--color-paper)" strokeWidth="1.2">
          <path d="M137 193c9 8 17 13 26 15m134 1c8-4 15-10 18-17m-134 76c24 10 71 11 107-1m-108-80c-3 22 2 43 5 54m100-50 3 19m-79 54-11-7m72-17 13-9m-23-38 16-2"/>
          <path d="m226 165 4 27 6-1-4-24"/><circle cx="231" cy="177" r="1"/><circle cx="233" cy="186" r="1"/>
        </g>
        {/* Neck, collar and face */}
        <path d="M215 111c1 11 0 22-6 29l18 22 22-23c-9-4-10-14-10-25Z" fill="var(--color-paper)"/>
        <path d="M215 119c5 11 14 14 26 13l-2-14Z" fill={`url(#${prefix}-dot)`} stroke="none"/>
        <path d="m210 136-9 9 10 23 15-9Zm36-1 11 9-12 23-16-8Z" fill="var(--color-paper)"/>
        <path d="M198 73c-8-6-15-2-14 8 1 8 6 13 13 13 2 13 5 22 14 29 9 7 24 8 34 2 11-6 16-17 17-31 7 1 13-5 13-13 1-8-6-11-12-6l-2-25-59-1Z" fill="var(--color-paper)"/>
        <path d="M195 79c-4-4-8 1-3 7m72-2c6-7 9-2 5 3m-67-15-3 17 7 14 5-5-5-16m52-11 2 18-8 16-3-5 6-17" strokeWidth="1.25"/>
        <path d="M197 80c-6-10-10-22-9-32 0-13 7-23 19-28 14-8 39-9 54 2 15 12 16 32 3 57l-4-14c1-7-2-14-7-19-17 9-34 10-52 9l-3 10Z" fill="currentColor"/>
        <path d="M191 41c12-17 37-21 52-18m-51 24c14-15 41-15 58-13m-53 16c17-9 39-8 53-13m4 8c7 6 10 14 9 23m-6-32c7 5 11 14 12 22" stroke="var(--color-paper)" strokeWidth="1" opacity=".76"/>
        <path d="M203 69c5-4 12-4 17-1m14 0c6-4 13-4 18 0" strokeWidth="3"/>
        <path d="M205 76c4-3 10-3 14 0m17 0c5-4 11-4 15 0m-39-1v3m31-4v3m-17 0-3 12c2 3 6 4 10 1" strokeWidth="1.65"/>
        <path d="M198 88c1 12 5 20 11 24 3 3 5 1 6-3 6 4 20 4 27 0 0 4 3 6 6 3 6-6 10-13 13-24-1 16-4 27-14 35-11 9-27 8-38 0-8-7-12-18-11-35Z" fill="currentColor" strokeWidth="1.4"/>
        <path d="M212 101c5-6 11-8 16-6 5-2 12 0 17 6-7-2-11-2-17 0-5-1-9-1-16 0Z" fill="currentColor" strokeWidth="1.3"/>
        <path d="M217 105c6 2 15 2 22 0" strokeWidth="1.5"/>
        <path d="m210 116 5 5m3-3 4 6m19-6-4 6m10-9-4 6" stroke="var(--color-paper)" strokeWidth="1" opacity=".7"/>
      </g>
    </svg>
  )
}

function ProjectArt({ item }: { item: (typeof projects)[number] }) {
  const [failed, setFailed] = useState(false)
  return <div aria-hidden="true" className="relative grid aspect-[1.55] place-items-center overflow-hidden border-b border-ink/35 bg-[#e8e8f2] text-ink">
    {item.image && !failed ? <img src={item.image} alt="" onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" loading="lazy"/>
      : item.title === 'Wolfin' ? <div className="grid w-[76%] -rotate-5 grid-cols-[1fr_auto] items-center gap-2 border border-ink bg-paper p-4 font-display text-[16px] shadow-[5px_5px_0_var(--color-ink)]">
        <span className="col-span-2 border-b border-ink/40 pb-2 text-3xl italic">Wolfin</span>
        <span>Post a request</span><span>01</span><span>Compare bids</span><span>02</span><span>Book a pro</span><span>03</span>
      </div> : <span className="font-display text-4xl italic">{item.title}</span>}
  </div>
}

function GuideNote({ children }: { children: ReactNode }) {
  return <div className="flex max-w-fit items-center gap-3 text-ink">
    <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-ink bg-paper"><span className="w-8"><Haris small/></span></span>
    <p className="font-hand text-[23px] leading-none"><span className="sr-only">Haris says: </span>{children}</p>
  </div>
}

const frame = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[5.45%]'
const action = 'inline-flex min-h-[48px] items-center justify-center gap-3 rounded-[5px_9px_6px_8px] border-2 border-ink bg-ink px-5 font-semibold text-paper transition-colors hover:bg-paper hover:text-ink'

export default function App() {
  const [active, setActive] = useState(0)
  const [preview, setPreview] = useState(0)
  const [quip, setQuip] = useState(-1)
  const [selected, setSelected] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [name, setName] = useState('')
  const [idea, setIdea] = useState('')
  const [notice, setNotice] = useState('')
  const project = projects[selected]
  const quips = ['Oh hi. The shoes are load-bearing.', 'Polo: casual. Kerning opinions: not casual.', 'Yes, I live in an SVG. Rent is fantastic.']

  function go(index: number) {
    setActive(index)
    setPreview(index)
    setQuip(-1)
  }

  function pick(index: number) {
    setPreview(index)
    setQuip(-1)
  }

  const next = preview === 0 ? 1 : preview
  const draft = `Hey Haris,\n\n${idea.trim()}\n\n${name.trim()}`

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-paper focus:p-4" href="#main">Skip to content</a>
      <header className="border-b border-ink/35">
        <div className={`${frame} flex min-h-[76px] flex-wrap items-center justify-between gap-x-5 gap-y-0 py-2`}>
          <a href="#intro" aria-label="Haris Mehmood, home" onClick={() => go(0)} className="inline-flex min-h-11 items-center gap-3 text-ink">
            <span className="grid size-[36px] -rotate-6 place-items-center rounded-full border border-ink font-hand text-[24px] font-bold leading-none">Hm</span>
            <span className="font-display text-[22px] font-bold italic tracking-tight">Haris Mehmood</span>
          </a>
          <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-7 lg:gap-9">
            {chapters.slice(1).map(({ id }, i) => <a key={id} href={`#${id}`} onClick={() => go(i + 1)} aria-current={active === i + 1 ? 'location' : undefined} className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-ink hover:underline aria-[current=location]:text-ink ${i === 2 ? 'text-ink' : ''}`}>{['Work', 'About', 'Say hello'][i]}{i === 2 && <Icon name="diagonal" size={15}/>}</a>)}
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="intro" className="relative isolate overflow-hidden border-b border-ink/40 bg-[#f4efdf]">
          <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 -z-10 size-full text-ink" aria-hidden="true">
            <defs><pattern id="grid-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="currentColor" opacity=".26"/></pattern></defs>
            <path d="M0 0h1440v700H0z" fill="url(#grid-dots)"/>
            <path d="M-39 661c156-127 252-91 375-68 236 43 408-4 425-152s-148-139-170-37 210 156 388 57 66-245 256-326c74-32 146-24 239-8" fill="none" stroke="currentColor" opacity=".22" strokeWidth="1.5" strokeDasharray="3 8" strokeLinecap="round"/>
            <path d="M1118 -45c-109 81-157 220-120 370s170 225 360 190 264-243 197-392-274-246-437-168Z" fill="currentColor" opacity=".035"/>
          </svg>
          <div className="grid w-full items-center gap-3 px-6 pt-12 sm:px-10 md:grid-cols-[1.05fr_1fr] md:gap-0 md:pt-0 lg:min-h-[min(670px,calc(100svh-140px))] lg:px-[6vw]">
            <div className="relative z-10 min-w-0 md:py-11">
              <h1 className="w-fit font-display text-[clamp(57px,13vw,100px)] leading-[.78] font-semibold italic tracking-[-.065em] text-ink md:text-[clamp(65px,9.65vw,190px)]">Haris<br/>Mehmood<span>.</span></h1>
              <svg viewBox="0 0 510 44" aria-hidden="true" className="mt-1 h-auto w-[85%] max-w-[510px] text-ink"><path d="M4 32C116 11 265 4 470 10c12 0 17 1 19 3-165-4-358 4-485 21Zm70 3c110-13 188-16 303-15-128 3-216 8-303 17Z" fill="currentColor"/></svg>
              <p className="mt-2 font-display text-[clamp(24px,3vw,37px)] leading-tight font-semibold tracking-tight">Product designer <span className="font-hand text-ink">with</span> an engineering bent.</p>
              <p className="mt-2 max-w-[440px] text-[16px] leading-relaxed text-soft">I make tricky flows like booking, payments, and tracking feel easier to use. Then I work with developers to get them shipped.</p>
              <a className={`${action} mt-6 shadow-[3px_4px_0_#233caa45] hover:shadow-none`} href={`#${chapters[next].id}`} onClick={() => go(next)}>{['', 'See the work', 'See my experience', 'Get in touch'][next]} <Icon name="arrow" size={19}/></a>
            </div>
            <figure className="relative mx-auto aspect-[1.13] w-full max-w-[730px] text-ink md:my-3">
              <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 570 520" aria-hidden="true" fill="none">
                <path d="M141 351c-26-114 53-218 179-225 120-7 178 74 157 163-23 96-125 151-229 117-32-10-62-27-88-49" fill="#e6e5ef" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6"/>
                <path d="M88 124v26m-13-13h26m-21-9 17 17m0-17-17 17M478 222v34m-17-17h34m-29-12 24 24m0-24-24 24M464 421v16m-8-8h16" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M408 381c21-15 49-14 49 0 0 11-22 12-22 1 0-12 22-18 49-19m-76 18 7-14m-7 14 16-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
              <button type="button" aria-label="Tap illustrated Haris to hear another line" onClick={() => setQuip((q) => (q + 1) % quips.length)} className="absolute left-[9%] top-[3%] w-[78%] cursor-pointer rounded-[35%] transition-transform hover:-translate-y-1 active:rotate-2 motion-reduce:transform-none">
                <Haris/>
              </button>
              <div className="pointer-events-none absolute right-[0%] top-[8%] grid min-h-11 w-[37%] rotate-[3deg] place-items-center rounded-[30%_36%_25%_30%] border-[1.5px] border-ink bg-paper px-2 py-2.5 text-center font-hand text-[clamp(17px,2vw,31px)] leading-none text-ink shadow-[3px_3px_0_#233caa44] sm:px-4">
                <p aria-live="polite">{quip < 0 ? chapters[preview].line : quips[quip]}</p>
                <svg aria-hidden="true" className="absolute -bottom-[13px] left-[20%] h-4 w-7 overflow-visible" viewBox="0 0 28 16"><path d="M1 0C3 8 0 12 0 15 8 13 16 8 26 3" fill="var(--color-paper)" stroke="currentColor" strokeWidth="1.5"/></svg>
              </div>
              <span className="pointer-events-none absolute bottom-[23%] right-[2%] rotate-[-9deg] font-hand text-[clamp(18px,2vw,29px)]">tap me!</span>
            </figure>
          </div>
          <div role="group" aria-label="Pick a stop to preview the tour" className="grid w-full grid-cols-2 border-t border-ink/30 bg-paper/85 text-ink sm:grid-cols-4">
            {chapters.map(({ id, title }, i) => <button type="button" key={id} aria-pressed={preview === i} onClick={() => pick(i)} className="flex min-h-[56px] cursor-pointer items-center justify-center gap-2 border-b border-r border-ink/25 px-2 py-2 font-display text-[clamp(16px,2vw,24px)] leading-none font-semibold italic transition-colors hover:bg-[#e6e5ef] aria-pressed:bg-ink aria-pressed:text-paper focus-visible:outline-offset-[-4px] sm:min-h-[70px] sm:gap-3 sm:border-b-0">
              <span className="font-hand text-[20px] not-italic" aria-hidden="true">0{i + 1}.</span>{title}
            </button>)}
          </div>
        </section>

        <section id="work" className={`${frame} scroll-mt-6 py-16 sm:py-22`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(49px,7vw,95px)] leading-[.89] font-semibold italic tracking-[-.055em] text-ink">Selected work.</h2>
            <GuideNote>Less “where do I tap?” More “got it.”</GuideNote>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {projects.map((item, index) => <button type="button" key={item.title} onClick={(event) => { trigger.current = event.currentTarget; setSelected(index); dialog.current?.showModal() }} className="group cursor-pointer border border-ink text-left transition-shadow hover:shadow-[5px_5px_0_var(--color-ink)]">
              <ProjectArt item={item}/>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2"><h3 className="font-display text-3xl font-bold italic tracking-tight">{item.title}</h3><span className="text-ink transition-transform group-hover:translate-x-1"><Icon name="diagonal"/></span></div>
                <p className="mt-2 text-[15px] text-soft">{item.describe}</p>
              </div>
            </button>)}
          </div>
          <a href="#about" onClick={() => go(2)} className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline underline-offset-4">Next stop: My experience <Icon name="down" size={16}/></a>
        </section>

        <section id="about" className="scroll-mt-6 border-y border-ink/40 bg-[#eeebdf]">
          <div className={`${frame} grid gap-8 py-16 md:grid-cols-[.9fr_1.1fr] md:items-start lg:py-22`}>
            <div><h2 className="font-display text-[clamp(51px,7vw,95px)] leading-[.9] font-semibold italic tracking-[-.055em] text-ink">Pixel brain.<br/>Code hands.</h2>
              <div className="mt-5"><GuideNote>And an alarming number of tabs.</GuideNote></div>
              <p className="mt-5 max-w-[460px] text-[16px] leading-relaxed">I’m a product designer based in Lahore, Pakistan. I use research, prototypes, and design systems to untangle mobile and web journeys. I like working with developers early, while there’s still time to make the tricky bits simpler.</p>
              <h3 className="mt-7 font-display text-2xl font-bold italic text-ink">Education &amp; certificates</h3>
              <ul className="mt-2 space-y-1 text-[15px] leading-relaxed text-soft"><li>BS Information Technology · University of Sahiwal, 2022–2026</li><li>UX Design Professional Certificate · Google, 2025</li><li>Introduction to Front-End Development · Meta, 2024</li></ul>
            </div>
            <div><h3 className="font-display text-3xl font-bold italic text-ink">Experience</h3>
              <ol className="mt-3 border-t border-ink/40">{roles.map(role => <li key={role.company} className="border-b border-ink/40 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"><h4 className="font-display text-[22px] font-bold leading-tight">{role.title} · {role.company}</h4><span className="text-sm text-soft">{role.dates}</span></div>
                {role.summary && <p className="mt-1 text-[15px] leading-relaxed text-soft">{role.summary}</p>}
              </li>)}</ol>
              <a href="#contact" onClick={() => go(3)} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline underline-offset-4">Next stop: Say hello <Icon name="down" size={16}/></a>
            </div>
          </div>
        </section>

        <section id="contact" className={`${frame} grid scroll-mt-6 gap-8 py-16 md:grid-cols-[1fr_1fr] lg:py-22`}>
          <div><h2 className="font-display text-[clamp(51px,7vw,95px)] leading-[.9] font-semibold italic tracking-[-.055em] text-ink">Let’s make<br/>something.</h2><div className="mt-5"><GuideNote>Bonus points if it’s a little odd.</GuideNote></div>
            <div className="mt-4 flex flex-wrap gap-x-5 text-ink"><a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">Email me <Icon name="diagonal" size={15}/></a><a href={linkedin} className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">LinkedIn <Icon name="diagonal" size={15}/></a></div>
          </div>
          <form className="grid content-start gap-3" onSubmit={async (event) => { event.preventDefault(); if (!name.trim() || !idea.trim()) { setNotice('Add your name and a note first.'); return } try { await navigator.clipboard.writeText(draft); setNotice('Draft copied. Nothing was sent.') } catch { setNotice('Couldn’t copy automatically. You can copy the draft below.') } }}>
            <p className="mb-1 text-[15px] text-soft">Write a quick intro you can copy into a message. This page doesn’t send or save it.</p>
            <label htmlFor="name" className="text-sm font-semibold">Your name</label>
            <input id="name" required value={name} onChange={event => { setName(event.target.value); setNotice('') }} className="min-h-11 border border-ink bg-white/40 p-2.5" autoComplete="name"/>
            <label htmlFor="idea" className="text-sm font-semibold">What are you thinking?</label>
            <textarea id="idea" required value={idea} onChange={event => { setIdea(event.target.value); setNotice('') }} rows={3} className="border border-ink bg-white/40 p-2.5"/>
            <button className={`${action} w-fit`} type="submit">Copy intro <Icon name="arrow" size={17}/></button>
            <p role="status" className="text-sm text-ink">{notice}</p>
            {notice.startsWith('Couldn’t') && <textarea aria-label="Generated introduction" readOnly value={draft} rows={5} className="border border-ink p-2.5"/>}
          </form>
        </section>
      </main>

      <footer className="border-t border-ink/40">
        <div className={`${frame} flex min-h-[72px] flex-wrap items-center justify-between gap-2 py-2 text-ink`}><p className="font-display text-[22px] font-semibold italic">Haris Mehmood</p><a href="#intro" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline" onClick={() => go(0)}>Back to the start <Icon name="diagonal" size={16}/></a></div>
      </footer>

      <dialog ref={dialog} onClose={() => trigger.current?.focus()} aria-labelledby="case-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(620px,calc(100%-32px))] overflow-auto border-2 border-ink bg-paper text-body shadow-[6px_6px_0_var(--color-ink)] backdrop:bg-[#13183a]/65">
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-3"><h2 id="case-title" className="font-display text-5xl font-bold italic tracking-tight text-ink">{project.title}</h2><button type="button" aria-label="Close project" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center border border-ink text-ink hover:bg-ink hover:text-paper"><Icon name="close"/></button></div>
          <p className="mb-5 mt-2 text-[16px] text-soft">{project.describe}</p>
          <ProjectArt key={project.title} item={project}/>
          <h3 className="mt-5 font-display text-2xl font-bold italic">My role</h3><p className="mt-1 text-[16px] leading-relaxed">{project.scope}</p>
          {project.link && <a href={project.link} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline underline-offset-4">View the original case study <Icon name="diagonal" size={16}/></a>}
        </div>
      </dialog>
    </>
  )
}
