import { useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const chapters = [
  { id: 'intro', title: 'The Intro', note: 'You are here.', line: 'Hey, I’m Haris. I’ll show you around!' },
  { id: 'work', title: 'Selected Work', note: 'The good stuff.', line: 'First stop: the work. Yes, I kept the weird ideas.' },
  { id: 'about', title: 'About Me', note: 'The plot thickens.', line: 'Here’s how my brain works. More or less.' },
  { id: 'contact', title: 'Say Hello', note: 'No awkward handshakes.', line: 'Last stop! Tell me what you’re making.' },
] as const

const projects = [
  { title: 'Offbeat', type: 'PRODUCT DESIGN / PROTOTYPING', theme: 'offbeat', describe: 'A listening space for music that doesn’t fit the algorithm.', question: 'What if finding a new favorite felt more like digging through a record bin?', approach: 'The design makes room for accidents: browse by mood, follow a sleeve that catches your eye, then save the track without interrupting the listen.' },
  { title: 'Form & Field', type: 'DESIGN SYSTEM / FRONT-END', theme: 'field', describe: 'A small parts kit for building interfaces with a point of view.', question: 'Can a design system make the next idea easier without making it look like the last one?', approach: 'A compact set of layout, type, and interaction primitives leaves the visual decisions open. The concept tests those parts across dense lists and slower, more editorial pages.' },
  { title: 'Sidequest', type: 'INTERACTION DESIGN / CREATIVE CODE', theme: 'side', describe: 'A playful little map for getting out of your usual loop.', question: 'Can a map make aimless wandering feel like the point?', approach: 'Instead of optimizing the route, the interface offers small prompts to notice what’s around you. The interactions borrow from paper maps and game menus.' },
]

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M3 12h17m-7-7 7 7-7 7" />,
    diagonal: <path d="M5 19 19 5M6 5h13v13" />,
    down: <path d="M12 3v17m-7-7 7 7 7-7" />,
    pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    sparkle: <path d="M12 1v22M1 12h22M4 4l16 16m0-16L4 20" />,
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
        <path d="M200 73c-7-6-15-1-14 8 1 7 6 13 13 13 2 18 12 32 28 33 16 1 31-14 34-31 7 0 12-6 13-13 1-7-5-11-11-7l-2-22-55-3Z" fill="var(--color-paper)"/>
        <path d="M196 78c-5-2-7 2-4 6m70-1c6-6 9-1 4 4m-65 13c5 15 14 25 26 26 13 1 23-7 29-20-10 10-19 13-29 11-11-2-16-8-20-14Z" fill={`url(#${prefix}-dot)`} strokeWidth="1.2"/>
        <path d="M198 79c-5-5-7-11-7-18-11-3-15-14-9-22 1 9 9 11 15 4-8-4-8-15-3-20 2 8 8 10 16 6 15-12 44-14 57 1 12 11 11 32-4 49l-3-21c-2-6-6-10-11-12-12 11-29 16-47 13l-2 17Z" fill="currentColor"/>
        <path d="M194 48c13 7 29 0 45-11 9-6 20-8 28 1m-65 4c10-2 19-11 31-13m24 16c8 5 11 13 9 23m-48-16c9-3 15-7 22-13" stroke="var(--color-paper)" strokeWidth="1" opacity=".8"/>
        <path d="M204 72c4-4 10-6 15-3m16 0c5-3 11-3 15 1m-22 8-3 12 6 2m-16 8c9 4 18 3 25-3-4 11-15 16-25 3Z" strokeWidth="1.6"/>
        <path d="M211 78v3m31-4v3" strokeWidth="3.4"/>
        <path d="M203 78c-2 13 18 17 20 3l1-5c-8-2-15-2-21 2Zm31-3c-1 12 16 16 20 3l1-5c-7-2-15-1-21 2Zm-10 3c3-2 6-3 10-2m21-1 8-1m-63 3 3 1" strokeWidth="1.3"/>
        <path d="m207 98 3-2m33-2 4 2m-20 15 5-1" strokeWidth="1.1"/>
      </g>
    </svg>
  )
}

function ProjectArt({ theme }: { theme: string }) {
  return <div aria-hidden="true" className={`relative grid aspect-[1.55] place-items-center overflow-hidden border-b border-ink ${theme === 'offbeat' ? 'bg-[#e6e8ff]' : theme === 'field' ? 'bg-[#eae3d4]' : 'bg-[#e2e9d3]'}`}>
    {theme === 'offbeat' ? <div className="relative grid aspect-square w-[53%] -rotate-9 place-items-center bg-ink text-paper shadow-[7px_8px_0_#171714]"><span className="absolute left-3 top-2 font-mono text-xs">SIDE A / 01</span><div className="grid aspect-square w-[64%] place-items-center rounded-full border border-paper bg-[repeating-radial-gradient(circle,transparent_0_4px,#f8f5e91f_5px_6px)]"><div className="grid aspect-square w-1/3 place-items-center rounded-full bg-paper text-ink">✳</div></div></div>
      : theme === 'field' ? <div className="grid w-[71%] -rotate-5 grid-cols-2 border-2 border-black bg-paper shadow-[7px_8px_0_#171714]"><div className="col-span-2 border-b border-black p-2 font-mono text-xs">FORM & FIELD / PARTS KIT</div><div className="grid aspect-square place-items-center border-r border-black font-display text-7xl text-ink">Aa</div><div className="grid aspect-square grid-cols-2 grid-rows-2 p-2"><i className="bg-ink"/><i className="rounded-full bg-[#e4c859]"/><i className="rounded-t-full bg-[#263a22]"/><i className="border border-ink"/></div></div>
      : <svg viewBox="0 0 300 175" className="w-[78%] -rotate-5 border-2 border-ink bg-paper shadow-[7px_8px_0_#20359d]"><path d="M0 45h300M0 90h300M0 135h300M50 0v175M100 0v175M150 0v175M200 0v175M250 0v175" stroke="#b9bee0"/><path d="M45 132c35 0 48-67 86-67s37 45 68 45 41-24 53-52" stroke="var(--color-ink)" strokeWidth="5" strokeDasharray="5 8" fill="none"/><circle cx="45" cy="132" r="10" fill="var(--color-ink)"/><path d="m252 33 4 13 13 3-13 4-4 13-4-13-13-4 13-3Z" fill="var(--color-ink)"/></svg>}
  </div>
}

function GuideNote({ children }: { children: ReactNode }) {
  return <div className="flex max-w-fit items-center gap-3 text-ink">
    <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-ink bg-paper"><span className="w-8"><Haris small/></span></span>
    <p className="font-hand text-[23px] leading-none"><span className="sr-only">Haris says: </span>{children}</p>
  </div>
}

const frame = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[5.45%]'
const eyebrow = 'font-mono text-[14px] font-medium tracking-[.1em] uppercase'
const action = 'inline-flex min-h-[48px] items-center justify-center gap-3 border-2 border-ink bg-ink px-5 font-semibold text-paper transition-colors hover:bg-paper hover:text-ink'

export default function App() {
  const [active, setActive] = useState(0)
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
    setQuip(-1)
  }

  const draft = `Hey Haris,\n\n${idea.trim()}\n\n${name.trim()}`

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-paper focus:p-4" href="#main">Skip to content</a>
      <header className="border-b border-ink/35">
        <div className={`${frame} flex min-h-[76px] flex-wrap items-center justify-between gap-x-5 gap-y-0 py-2`}>
          <a href="#intro" aria-label="Haris Mehmood, home" onClick={() => go(0)} className="inline-flex min-h-11 items-center gap-3 text-ink">
            <span className="grid size-[36px] -rotate-6 place-items-center border-[1.5px] border-ink font-display text-[21px] font-extrabold tracking-[-.13em]">HM<span className="sr-only">.</span></span>
            <span className="font-display text-[17px] font-bold tracking-tight">Haris Mehmood<span className="text-ink">.</span></span>
          </a>
          <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-7 lg:gap-9">
            {chapters.slice(1).map(({ id }, i) => <a key={id} href={`#${id}`} onClick={() => go(i + 1)} aria-current={active === i + 1 ? 'location' : undefined} className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-ink hover:underline aria-[current=location]:text-ink ${i === 2 ? 'text-ink' : ''}`}>{['Work', 'About', 'Say hello'][i]}{i === 2 && <Icon name="diagonal" size={15}/>}</a>)}
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="intro" className="border-b border-ink/40">
          <div className={`${frame} grid items-center gap-4 pb-9 pt-11 lg:min-h-[635px] lg:grid-cols-[1.09fr_1fr] lg:gap-0 lg:py-12`}>
            <div className="relative z-10">
              <div className={`${eyebrow} mb-6 flex items-center gap-3 text-ink`}><span className="h-px w-7 bg-ink"/> THE INTERNET STUDIO OF</div>
              <h1 className="font-display text-[clamp(65px,10.3vw,145px)] leading-[.81] font-extrabold tracking-[-.095em] text-ink lg:text-[clamp(80px,9.1vw,138px)]">Haris<br/>Mehmood<span className="tracking-[-.12em]">.</span></h1>
              <p className="mt-7 font-display text-[clamp(21px,2.25vw,32px)] leading-tight font-bold tracking-[-.045em]">Digital designer<span className="text-ink">.</span> Design engineer<span className="text-ink">.</span></p>
              <p className="mt-3 max-w-[420px] text-[17px] leading-[1.55] text-soft">I make digital things that feel a little more human. Part pixels, part code, mostly curiosity.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a className={`${action} shadow-[4px_4px_0_var(--color-ink)] hover:shadow-none`} href="#work" onClick={() => go(1)}>Take the tour <Icon name="arrow" size={19}/></a>
                <span className="font-hand text-[22px] leading-none text-ink">He’s your guide, by the way.</span>
              </div>
            </div>
            <figure className="relative mx-auto aspect-[1.10] w-full max-w-[580px] text-ink">
              <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 570 520" aria-hidden="true" fill="none">
                <defs><pattern id="grid-dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" opacity=".33"/></pattern></defs>
                <rect x="29" y="42" width="512" height="436" fill="url(#grid-dots)"/>
                <path d="M29 64V42h24m464 0h24v22m0 392v22h-24m-464 0H29v-22" stroke="currentColor" strokeWidth="1.1"/>
                <circle cx="300" cy="263" r="171" stroke="currentColor" strokeDasharray="3 6" opacity=".5"/>
                <path d="M71 130v24m-12-12h24m-20-8 16 16m0-16-16 16M469 199v36m-18-18h36m-31-13 26 26m0-26-26 26M464 412v16m-8-8h16" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M403 380c25-9 49-4 47 10-2 13-25 14-25 2 0-11 20-16 38-10m-59-2 10-10m-10 10 15 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
              <button type="button" aria-label="Tap illustrated Haris to hear another line" onClick={() => setQuip((quip + 1) % quips.length)} className="group absolute left-[10%] top-[10%] w-[78%] cursor-pointer rounded-[35%] transition-transform hover:-translate-y-1 motion-reduce:transform-none">
                <Haris/>
              </button>
              <button type="button" onClick={() => setQuip((quip + 1) % quips.length)} className="absolute right-[2%] top-[6%] z-10 grid min-h-11 w-[43%] rotate-[4deg] cursor-pointer place-items-center rounded-[49%_44%_46%_40%] border-[1.5px] border-ink bg-paper px-3 py-2.5 text-center font-hand text-[clamp(17px,2vw,26px)] leading-[.92] text-ink shadow-[3px_3px_0_var(--color-ink)] hover:-rotate-1" title="Tap for another line">
                <span aria-live="polite">{quip < 0 ? chapters[active].line : quips[quip]}</span>
                <svg aria-hidden="true" className="absolute -bottom-[13px] left-[20%] h-4 w-7 overflow-visible" viewBox="0 0 28 16"><path d="M1 0C3 8 0 12 0 15 8 13 16 8 26 3" fill="var(--color-paper)" stroke="currentColor" strokeWidth="1.5"/></svg>
              </button>
              <span className="pointer-events-none absolute bottom-[22%] right-[3%] rotate-[-9deg] font-hand text-[clamp(17px,2vw,24px)]">tap me!</span>
              <figcaption className="absolute bottom-[2.5%] left-[5%] right-[5%] flex justify-between gap-2 font-mono text-xs font-medium tracking-[.09em] uppercase"><span>Fig. 01 / Your guide</span><span>100% ink, 0% chill</span></figcaption>
            </figure>
          </div>
        </section>

        <section aria-label="Tour map" className="border-b border-ink/40 bg-[#eeebdf]">
          <div className={`${frame} grid gap-5 py-6 lg:grid-cols-[.74fr_3.26fr] lg:items-center`}>
            <div className="flex items-center gap-2.5 self-start text-ink lg:mt-3"><Icon name="pin" size={21}/><span className={eyebrow}>The tour map</span></div>
            <ol className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 sm:gap-0">
              {chapters.map(({ id, title, note }, i) => (
                <li key={id} className="relative">
                  {i < 3 && <span aria-hidden="true" className="absolute left-[44px] right-[7px] top-[20px] hidden border-t border-dashed border-ink/55 sm:block"/>}
                  <a href={`#${id}`} onClick={() => go(i)} aria-current={active === i ? 'location' : undefined} className="group relative inline-flex min-h-11 flex-col items-start pr-2 text-ink">
                    <span className={`grid size-[40px] place-items-center rounded-full border border-ink font-mono text-sm font-medium group-hover:bg-ink group-hover:text-paper ${active === i ? 'bg-ink text-paper' : 'bg-[#eeebdf]'}`}>0{i + 1}</span>
                    <span className="mt-2 font-display text-[17px] font-bold tracking-tight group-hover:underline">{title}</span>
                    <span className="text-sm text-soft">{active === i ? 'You are here.' : i === 0 ? 'Back to the start.' : note}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="work" className={`${frame} scroll-mt-6 py-16 sm:py-22`}>
          <div className={`${eyebrow} flex items-center gap-3 text-ink`}><Icon name="sparkle" size={18}/> 02 / Selected work</div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(49px,7vw,95px)] leading-[.89] font-extrabold tracking-[-.085em] text-ink">Stuff I make<span>.</span></h2>
            <div className="max-w-[365px]"><GuideNote>Yes, I kept the weird ideas.</GuideNote><p className="mt-2 text-[16px] leading-relaxed text-soft">Three concept projects exploring where product design and front-end experiments meet.</p></div>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {projects.map((item, index) => <button type="button" key={item.title} onClick={(event) => { trigger.current = event.currentTarget; setSelected(index); dialog.current?.showModal() }} className="group cursor-pointer border border-ink text-left transition-shadow hover:shadow-[5px_5px_0_var(--color-ink)]">
              <ProjectArt theme={item.theme}/>
              <div className="p-5">
                <p className="font-mono text-sm text-ink">{item.type}</p>
                <div className="mt-2 flex items-center justify-between gap-2"><h3 className="font-display text-3xl font-bold tracking-tight">{item.title}</h3><span className="text-ink transition-transform group-hover:translate-x-1"><Icon name="diagonal"/></span></div>
                <p className="mt-2 text-[15px] text-soft">{item.describe}</p>
              </div>
            </button>)}
          </div>
          <a href="#about" onClick={() => go(2)} className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline underline-offset-4">Next stop: About me <Icon name="down" size={16}/></a>
        </section>

        <section id="about" className="scroll-mt-6 border-y border-ink/40 bg-[#eeebdf]">
          <div className={`${frame} grid gap-8 py-16 md:grid-cols-[1fr_1fr] md:items-start lg:py-22`}>
            <div><p className={`${eyebrow} text-ink`}>03 / About me</p><h2 className="mt-4 font-display text-[clamp(51px,7vw,95px)] leading-[.9] font-extrabold tracking-[-.085em] text-ink">Pixel brain.<br/>Code hands.</h2><div className="mt-5"><GuideNote>And an alarming number of tabs.</GuideNote></div></div>
            <div><p className="max-w-[540px] text-lg leading-relaxed">I’m Haris, a digital designer drawn to the part where a good idea has to survive a real browser. I like making the jump from sketch to interface myself: the weird little details usually turn up along the way.</p>
              <h3 className={`${eyebrow} mt-7 text-ink`}>What I bring to a project</h3>
              <ul className="mt-3 border-t border-ink/40">{['Product design — flows, interfaces, and prototypes', 'Design systems — reusable parts with room to play', 'Design engineering — interactions that work in code'].map(item => <li className="border-b border-ink/40 py-3 text-[15px]" key={item}>{item}</li>)}</ul>
              <a href="#contact" onClick={() => go(3)} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline underline-offset-4">Next stop: Say hello <Icon name="down" size={16}/></a>
            </div>
          </div>
        </section>

        <section id="contact" className={`${frame} grid scroll-mt-6 gap-8 py-16 md:grid-cols-[1fr_1fr] lg:py-22`}>
          <div><p className={`${eyebrow} text-ink`}>04 / Say hello</p><h2 className="mt-4 font-display text-[clamp(51px,7vw,95px)] leading-[.9] font-extrabold tracking-[-.085em] text-ink">Let’s make<br/>something.</h2><div className="mt-5"><GuideNote>Bonus points if it’s a little odd.</GuideNote></div></div>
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
        <div className={`${frame} flex min-h-[72px] flex-wrap items-center justify-between gap-2 py-2 text-ink`}><p className={eyebrow}>Haris Mehmood / Digital studio</p><a href="#intro" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline" onClick={() => go(0)}>Back to the start <Icon name="diagonal" size={16}/></a></div>
      </footer>

      <dialog ref={dialog} onClose={() => trigger.current?.focus()} aria-labelledby="case-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(620px,calc(100%-32px))] overflow-auto border-2 border-ink bg-paper text-body shadow-[6px_6px_0_var(--color-ink)] backdrop:bg-[#13183a]/65">
        <div className="p-5 sm:p-8">
          <div className="flex items-center justify-between gap-3"><p className={`${eyebrow} text-ink`}>Concept study / 0{selected + 1}</p><button type="button" aria-label="Close project" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center border border-ink text-ink hover:bg-ink hover:text-paper"><Icon name="close"/></button></div>
          <h2 id="case-title" className="mt-2 font-display text-5xl font-extrabold tracking-tight text-ink">{project.title}</h2>
          <p className="mb-5 mt-2 text-[16px] text-soft">{project.describe}</p>
          <ProjectArt theme={project.theme}/>
          <h3 className="mt-5 font-display text-xl font-bold">The question</h3><p className="mt-1 text-[16px] leading-relaxed">{project.question}</p>
          <h3 className="mt-4 font-display text-xl font-bold">The approach</h3><p className="mt-1 text-[16px] leading-relaxed">{project.approach}</p>
        </div>
      </dialog>
    </>
  )
}
