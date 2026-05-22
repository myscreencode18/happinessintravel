import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const CIRCUITS = [
  {
    id:'wildlife', emoji:'🐯', title:'Wildlife', sub:'Kanha · Bandhavgarh · Pench',
    desc:"Journey into the heart of Central India's tiger country — expert-curated safaris with premium stays.",
    tags:['Tiger Reserves','Bird Watching','Night Safaris','Eco Lodges'],
    bg:'from-[#071510] to-[#0f2218]', accent:'#4CAF82',
  },
  {
    id:'spiritual', emoji:'🕌', title:'Spiritual', sub:'Jyotirling · Temples · Pilgrimages',
    desc:'Sacred journeys across MP\'s revered temples — planned with devotion, delivered with care.',
    tags:['Mahakaleshwar','Omkareshwar','Orchha','Chitrakoot'],
    bg:'from-[#130a04] to-[#221508]', accent:'#E09B3D',
  },
  {
    id:'heritage', emoji:'🏛️', title:'Heritage', sub:'Gwalior · Orchha · Khajuraho',
    desc:'Traverse centuries of history through UNESCO sites, royal palaces, and timeless monuments.',
    tags:['Gwalior Fort','Khajuraho','Orchha Palace','Mandu'],
    bg:'from-[#100c03] to-[#1e1806]', accent:'#FFCB18',
  },
  {
    id:'adventure', emoji:'⛺', title:'Adventure', sub:'Pachmarhi · Rafting · Trekking',
    desc:"Adrenaline-driven escapes through MP's diverse terrain — hill stations to river gorges.",
    tags:['Pachmarhi Hills','Narmada Rafting','Rock Climbing','Forest Camping'],
    bg:'from-[#030b16] to-[#081825]', accent:'#4A90D9',
  },
]

export default function MadhyaPradesh() {
  const [active, setActive] = useState(0)
  const cur = CIRCUITS[active]

  return (
    <section id="mp" className="py-20 md:py-28 bg-[#050D18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.65 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-0.5 bg-[#FFCB18] shrink-0" />
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase text-[#FFCB18]">Explore Madhya Pradesh</span>
          </div>
          <h2 className="font-serif font-bold text-white" style={{ fontSize:'clamp(2rem,4vw,3.2rem)', lineHeight:1.1 }}>
            Curated Circuits.{' '}
            <em className="italic text-[#FFCB18]">Unforgettable Journeys.</em>
          </h2>
        </motion.div>

        {/* Tab grid — 2 cols mobile, 4 cols md+ */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-white/7 border-b-0">
          {CIRCUITS.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className={`flex flex-col items-center gap-2 py-5 px-3 border-b border-white/7 transition-all duration-200 ${
                i % 2 === 0 ? 'border-r border-white/7' : ''
              } md:border-r ${i === 3 ? 'md:border-r-0' : ''} ${
                active === i ? 'bg-[#FFCB18]/6' : 'hover:bg-white/3'
              }`}
              style={{ borderBottom: active === i ? `3px solid ${c.accent}` : '3px solid transparent' }}
            >
              <span className="text-2xl">{c.emoji}</span>
              <span className={`text-[0.68rem] font-semibold tracking-[0.1em] uppercase ${active === i ? 'text-white' : 'text-[#AEB6C2]'}`}>
                {c.title}
              </span>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div key={cur.id}
            initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-10 }} transition={{ duration:0.3 }}
            className={`relative overflow-hidden bg-gradient-to-br ${cur.bg} border border-white/7 border-t-0`}
            style={{ borderTop: `3px solid ${cur.accent}` }}
          >

            <div className="absolute -bottom-6 -right-4 text-[10rem] sm:text-[12rem] lg:text-[14rem] opacity-[0.04] leading-none select-none pointer-events-none">
  {cur.emoji}
</div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative z-10">

              {/* Left */}
              <div className="p-8 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/7">
                <p className="text-[0.6rem] tracking-[0.22em] uppercase text-[#FFCB18] mb-2">{cur.sub}</p>
                <h3 className="font-serif font-bold text-white mb-4" style={{ fontSize:'clamp(1.6rem,3vw,2.4rem)' }}>
                  {cur.title}
                </h3>
                <p className="text-[0.88rem] text-[#AEB6C2] leading-relaxed mb-8 max-w-md">{cur.desc}</p>
                <a href="#contact">
                  <button className="flex items-center gap-2 bg-[#FFCB18] text-[#010E33] font-bold text-[0.72rem] tracking-[0.1em] uppercase px-6 py-3 hover:bg-white transition-all duration-200">
                    Plan This Circuit <ArrowRight size={14} />
                  </button>
                </a>
              </div>

              {/* Right — tags */}
              <div className="p-8 sm:p-10 flex flex-col justify-center gap-3">
                {cur.tags.map(t => (
                  <div key={t} className="flex items-center gap-3 bg-black/25 px-4 py-3.5"
                    style={{ border: `1px solid ${cur.accent}30` }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FFCB18] shrink-0" />
                    <span className="text-[0.85rem] text-white/80">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
