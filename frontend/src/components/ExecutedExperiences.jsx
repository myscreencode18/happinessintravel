import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, MapPin, Star, ChevronLeft, ChevronRight } from 'lucide-react'

const CASES = [
  {
    id:1, cat:'Corporate Event', title:'Dubai Corporate Meet',
    pax:'120 Participants', loc:'Dubai, UAE',
    scope:'End-to-end planning — flights, hotel, venue, on-ground execution.',
    quote:'Flawless coordination from Indore to Dubai. Leadership team was thoroughly impressed.',
    by:'VP Operations, VIVO India', color:'#FFCB18', bg:'from-[#060e1e] to-[#0d1e3a]',
  },
  {
    id:2, cat:'Group Travel', title:'Bandhavgarh Wildlife Retreat',
    pax:'65 Participants', loc:'Bandhavgarh, MP',
    scope:'Curated wildlife experience with luxury stays, safaris, and custom activities.',
    quote:'Every detail was taken care of. The safari was once-in-a-lifetime, perfectly organised.',
    by:'HR Head, Asian Paints', color:'#4CAF82', bg:'from-[#040d09] to-[#0c1f12]',
  },
  {
    id:3, cat:'International Event', title:'Singapore Tech Conference',
    pax:'85 Participants', loc:'Singapore',
    scope:'Corporate travel, conference logistics, visa support, team coordination.',
    quote:'Remarkable logistics. They handled everything with zero hassle on our end.',
    by:'Director, Persistent Systems', color:'#4A90D9', bg:'from-[#040810] to-[#0a1428]',
  },
  {
    id:4, cat:'Heritage Tour', title:'MP Heritage Circuit',
    pax:'200 Participants', loc:'Gwalior · Orchha · Khajuraho',
    scope:'5-day curated heritage journey covering three UNESCO-listed destinations.',
    quote:'Seamless travel, exceptional hospitality. Our team came back with stories for years.',
    by:'MD, Central Bank of India', color:'#FFCB18', bg:'from-[#0d0900] to-[#1e1604]',
  },
]

export default function ExecutedExperiences() {
  const [idx, setIdx] = useState(0)
  const c = CASES[idx]

  return (
    <section id="proof" className="py-20 md:py-28 bg-[#07101F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.65 }}
          className="flex flex-wrap items-end justify-between gap-5 mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-7 h-0.5 bg-[#FFCB18] shrink-0" />
              <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase text-[#FFCB18]">Executed Experiences</span>
            </div>
            <h2 className="font-serif font-bold text-white" style={{ fontSize:'clamp(2rem,4vw,3.2rem)', lineHeight:1.1 }}>
              Proof in <em className="italic text-[#FFCB18]">Every Detail.</em>
            </h2>
          </div>
          {/* Arrows */}
          <div className="flex gap-2">
            {[{ fn:()=>setIdx((idx-1+CASES.length)%CASES.length), Icon:ChevronLeft },
              { fn:()=>setIdx((idx+1)%CASES.length), Icon:ChevronRight }].map(({fn,Icon},i) => (
              <button key={i} onClick={fn}
                className="w-11 h-11 flex items-center justify-center border border-white/10 text-white hover:border-[#FFCB18] hover:text-[#FFCB18] transition-all duration-200">
                <Icon size={18} />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div key={c.id}
            initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-16 }} transition={{ duration:0.36 }}
            className="grid grid-cols-1 lg:grid-cols-2"
            style={{ borderTop: `3px solid ${c.color}` }}
          >
            {/* Visual */}
            <div className={`bg-gradient-to-br ${c.bg} p-8 sm:p-10 flex flex-col justify-between min-h-[280px] relative overflow-hidden border border-white/7 lg:border-r-0`}>
              <div className="absolute right-0 bottom-0 font-serif font-black opacity-[0.05] leading-none select-none pointer-events-none"
                style={{ fontSize:'9rem', color: c.color }}>
                {String(idx+1).padStart(2,'0')}
              </div>
              <div>
                <span className="inline-block text-[0.6rem] tracking-[0.18em] uppercase px-3 py-1 mb-5"
                  style={{ background:`${c.color}18`, border:`1px solid ${c.color}40`, color:c.color }}>
                  {c.cat}
                </span>
                <h3 className="font-serif font-bold text-white text-2xl sm:text-3xl">{c.title}</h3>
              </div>
              <div className="flex flex-wrap gap-4 mt-6">
                {[{ Icon:MapPin, text:c.loc }, { Icon:Users, text:c.pax }].map(({Icon,text}) => (
                  <div key={text} className="flex items-center gap-1.5">
                    <Icon size={13} style={{ color:c.color }} />
                    <span className="text-[0.75rem] text-[#AEB6C2]">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="bg-[#01174D]/20 border border-white/7 border-t-0 lg:border-t lg:border-l-0 p-8 sm:p-10 flex flex-col justify-between"
              style={{ borderLeft: `3px solid ${c.color}` }}>
              <div>
                <p className="text-[0.6rem] tracking-[0.22em] uppercase text-[#AEB6C2] mb-2">Scope of Work</p>
                <p className="text-[0.88rem] text-[#AEB6C2] leading-relaxed mb-6">{c.scope}</p>
                <div className="h-px bg-[#FFCB18]/15 mb-6" />
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_,i) => <Star key={i} size={12} fill="#FFCB18" color="#FFCB18"/>)}
                </div>
                <blockquote className="font-serif italic text-white text-[1rem] leading-relaxed mb-3">
                  "{c.quote}"
                </blockquote>
                <p className="text-[0.72rem] text-[#FFCB18] tracking-wide">— {c.by}</p>
              </div>

              {/* Dots */}
              <div className="flex gap-1.5 mt-8">
                {CASES.map((_,i) => (
                  <button key={i} onClick={() => setIdx(i)}
                    className="h-[3px] transition-all duration-300 rounded-none border-none cursor-pointer"
                    style={{ width: i===idx ? 22 : 7, background: i===idx ? '#FFCB18' : 'rgba(255,255,255,0.12)' }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
