import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function MapSVG() {
  const routes = [
    'M 80 260 Q 220 190 400 220 Q 560 248 720 170',
    'M 120 320 Q 270 275 460 295 Q 610 312 760 260',
    'M 60 180 Q 200 160 370 180 Q 510 198 660 148',
    'M 200 370 Q 350 330 540 348 Q 680 362 800 318',
  ]
  const nodes = [
    [80,260],[720,170],[120,320],[760,260],
    [60,180],[660,148],[200,370],[800,318],[400,220],[460,295],
  ]
  return (
    <svg viewBox="0 0 880 440" className="absolute inset-0 w-full h-full opacity-30">
      <defs>
        <radialGradient id="ng" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFCB18" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#FFCB18" stopOpacity="0"/>
        </radialGradient>
      </defs>
      {[...Array(11)].map((_,i) => (
        <line key={`h${i}`} x1="0" y1={i*44} x2="880" y2={i*44} stroke="#01174D" strokeWidth="0.6"/>
      ))}
      {[...Array(22)].map((_,i) => (
        <line key={`v${i}`} x1={i*44} y1="0" x2={i*44} y2="440" stroke="#01174D" strokeWidth="0.6"/>
      ))}
      {routes.map((d,i) => (
        <path key={i} d={d} fill="none" stroke="#FFCB18" strokeWidth="1.4"
          strokeDasharray="8 5"
          className="anim-dash"
          style={{ animationDelay: `${i * 1.4}s`, animationDuration: `${5+i}s` }}
        />
      ))}
      {nodes.map(([cx,cy],i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="18" fill="url(#ng)"/>
          <circle cx={cx} cy={cy} r="3.5" fill="#FFCB18"
            className="anim-dot"
            style={{ animationDelay:`${i*0.35}s` }}
          />
        </g>
      ))}
    </svg>
  )
}

const TICKERS = [
  'Indore → Dubai  ·  120 Pax  ·  Corporate Meet',
  'Mumbai → Singapore  ·  85 Pax  ·  Group Tour',
  'Delhi → London  ·  45 Pax  ·  Conference',
  'Bhopal → Bali  ·  60 Pax  ·  Team Retreat',
]

const STATS = [
  { n: '500+', l: 'Events Executed' },
  { n: '15K+', l: 'Travellers Moved' },
  { n: '50+',  l: 'Corporate Clients' },
]

export default function Hero() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setTick(p => (p+1) % TICKERS.length), 3200)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#010E33] via-[#020C22] to-[#050D18]">
      <MapSVG />

      {/* Overlay glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_15%_50%,rgba(1,23,77,0.7)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#07101F] to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.2, duration:0.7 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-7 h-[2px] bg-[#FFCB18] shrink-0" />
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase text-[#FFCB18]">
              Est. 2010 · Indore, India
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity:0, y:36 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4, duration:0.9 }}
            className="font-serif font-bold text-white leading-[1.06] mb-5"
            style={{ fontSize: 'clamp(2.6rem, 6vw, 5rem)' }}
          >
            We Move{' '}
            <em className="italic text-[#FFCB18]">Experiences</em>
            <br />Across Borders.
          </motion.h1>

          {/* Subline */}
          <motion.p
            initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.65, duration:0.7 }}
            className="text-[0.88rem] text-[#AEB6C2] tracking-[0.1em] mb-10"
          >
            Corporate Events &nbsp;·&nbsp; Group Travel &nbsp;·&nbsp; Fleet Logistics
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.85, duration:0.6 }}
            className="flex flex-wrap gap-3 mb-14"
          >
            <a href="#contact">
              <button className="flex items-center gap-2 bg-[#FFCB18] text-[#010E33] font-bold text-[0.72rem] tracking-[0.1em] uppercase px-6 py-3.5 hover:bg-white transition-all duration-200 hover:-translate-y-0.5">
                Plan Corporate Event <ArrowRight size={15} />
              </button>
            </a>
            <a href="#contact">
              <button className="flex items-center gap-2 bg-transparent text-white text-[0.72rem] tracking-[0.1em] uppercase px-6 py-3.5 border border-white/25 hover:border-[#FFCB18] hover:text-[#FFCB18] transition-all duration-200">
                Plan Your Trip
              </button>
            </a>
          </motion.div>

          {/* Ticker */}
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.1 }}
            className="flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFCB18] shrink-0 anim-dot" />
            <span className="text-[0.7rem] text-[#AEB6C2] tracking-wide transition-all duration-500">
              {TICKERS[tick]}
            </span>
          </motion.div>
        </div>

        {/* Stats — visible md+ */}
        <motion.div
          initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} transition={{ delay:1.0, duration:0.8 }}
          className="hidden xl:flex flex-col gap-6 absolute right-12 bottom-20 text-right"
        >
          {STATS.map(s => (
            <div key={s.n}>
              <p className="font-serif font-bold text-[2rem] text-[#FFCB18] leading-none">{s.n}</p>
              <p className="text-[0.6rem] text-[#AEB6C2] tracking-[0.14em] uppercase mt-1">{s.l}</p>
            </div>
          ))}
        </motion.div>

        {/* Mobile stats row */}
        <motion.div
          initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.2 }}
          className="flex xl:hidden justify-between mt-12 pt-8 border-t border-white/5"
        >
          {STATS.map(s => (
            <div key={s.n} className="text-center">
              <p className="font-serif font-bold text-[1.6rem] text-[#FFCB18] leading-none">{s.n}</p>
              <p className="text-[0.58rem] text-[#AEB6C2] tracking-[0.1em] uppercase mt-1">{s.l}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-[#FFCB18] to-transparent anim-float" />
        <span className="text-[0.55rem] text-[#AEB6C2] tracking-[0.2em] uppercase">Scroll</span>
      </motion.div>
    </section>
  )
}
