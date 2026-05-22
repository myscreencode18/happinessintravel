import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, Globe, Bus, ArrowRight } from 'lucide-react'

const PANELS = [
  {
    id: 'corporate', Icon: Building2,
    label: 'Corporate Events', sub: 'End-to-End Planning',
    desc: 'From international conferences to team offsites — every dimension of corporate event planning handled with precision and scale.',
    items: ['International & Domestic Events', 'Conference Management', 'Team Offsites & Retreats', 'Logistics + Travel + Stay'],
    bg: 'from-[#01174D] to-[#0A2A6B]',
  },
  {
    id: 'travel', Icon: Globe,
    label: 'Travel Experiences', sub: 'Group & Curated',
    desc: 'Thoughtfully designed journeys across Madhya Pradesh, India and the world — flawlessly executed for any group size.',
    items: ['Group Tours (10–500+ Pax)', 'MP Heritage Circuits', 'International Holidays', 'Pilgrimage & Spiritual Routes'],
    bg: 'from-[#1F3D2B] to-[#2F5D50]',
  },
  {
    id: 'fleet', Icon: Bus,
    label: 'Fleet Management', sub: 'Mobility Infrastructure',
    desc: 'Modern, well-maintained vehicles for every group size. Reliable, punctual, professional — every journey.',
    items: ['Urbania — Luxury Group', 'Innova Crysta — Executive', 'SML & Tempo — Large Groups', 'Volvo Coaches — Long Haul'],
    bg: 'from-[#111827] to-[#1e2a3a]',
  },
]

export default function Offerings() {
  const [active, setActive] = useState(0)

  return (
    <section id="offerings" className="py-20 md:py-28 bg-[#07101F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.65 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-0.5 bg-[#FFCB18] shrink-0" />
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase text-[#FFCB18]">What We Handle</span>
          </div>
          <h2 className="font-serif font-bold text-white" style={{ fontSize:'clamp(2rem,4vw,3.2rem)', lineHeight:1.1 }}>
            Three Pillars.{' '}
            <em className="italic text-[#FFCB18]">One Promise.</em>
          </h2>
        </motion.div>

        {/* Tab bar */}
        <div className="flex overflow-x-auto border-b border-white/7 mb-0 -mb-px">
          {PANELS.map((p, i) => {
            const Icon = p.Icon
            return (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-5 sm:px-7 py-3.5 text-[0.72rem] font-semibold tracking-[0.08em] uppercase whitespace-nowrap transition-all duration-200 border-b-2 shrink-0 ${
                  active === i
                    ? 'border-[#FFCB18] text-white'
                    : 'border-transparent text-[#AEB6C2] hover:text-white'
                }`}
                style={{ marginBottom: '-1px' }}
              >
                <Icon size={14} className={active === i ? 'text-[#FFCB18]' : 'text-[#AEB6C2]'} />
                <span className="hidden sm:inline">{p.label}</span>
                <span className="sm:hidden">{p.id === 'corporate' ? 'Corporate' : p.id === 'travel' ? 'Travel' : 'Fleet'}</span>
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <AnimatePresence mode="wait">
          {PANELS.map((p, i) => active === i && (
            <motion.div key={p.id}
              initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-14 }} transition={{ duration:0.32 }}
              className={`bg-gradient-to-br ${p.bg} border border-white/7 border-t-0`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

                {/* Left */}
                <div className="p-8 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/7">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#FFCB18]/10 border border-[#FFCB18]/25 mb-6">
                    <p.Icon size={22} className="text-[#FFCB18]" />
                  </div>
                  <p className="text-[0.6rem] tracking-[0.22em] uppercase text-[#FFCB18] mb-2">{p.sub}</p>
                  <h3 className="font-serif font-semibold text-white mb-4" style={{ fontSize:'clamp(1.4rem,2.5vw,2rem)' }}>
                    {p.label}
                  </h3>
                  <p className="text-[0.88rem] text-[#AEB6C2] leading-relaxed mb-8 max-w-md">{p.desc}</p>
                  <a href="#contact">
                    <button className="flex items-center gap-2 text-[#FFCB18] border border-[#FFCB18]/30 text-[0.72rem] font-semibold tracking-[0.1em] uppercase px-5 py-2.5 hover:bg-[#FFCB18] hover:text-[#010E33] transition-all duration-200">
                      Enquire Now <ArrowRight size={13} />
                    </button>
                  </a>
                </div>

                {/* Right — features */}
                <div className="p-8 sm:p-10 flex flex-col justify-center gap-3">
                  {p.items.map(item => (
                    <div key={item} className="flex items-center gap-3 bg-black/20 border border-white/6 px-4 py-3.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FFCB18] shrink-0" />
                      <span className="text-[0.85rem] text-white/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
