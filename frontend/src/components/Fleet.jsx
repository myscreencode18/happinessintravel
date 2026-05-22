import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Shield, ArrowRight } from 'lucide-react'

const VEHICLES = [
  {
    id:'urbania', name:'Force Urbania', tag:'Luxury Group', cap:'13–17 Seats',
    use:'Corporate transfers, airport pickups, premium group travel.',
    feats:['Premium Interiors','Individual AC Vents','Entertainment System','GPS Enabled'],
    color:'#FFCB18', bg:'from-[#080e1e] to-[#101a32]',
  },
  {
    id:'innova', name:'Toyota Innova Crysta', tag:'Executive', cap:'6–7 Seats',
    use:'Executive travel, VIP transfers, small group movement.',
    feats:['Leather Seating','Climate Control','Spacious Legroom','Professional Driver'],
    color:'#C8A832', bg:'from-[#120900] to-[#221500]',
  },
  {
    id:'sml', name:'SML Isuzu Bus', tag:'Large Groups', cap:'35–45 Seats',
    use:'Large group travel, conference shuttles, corporate events.',
    feats:['High Capacity','Luggage Bay','Full AC','Interstate Ready'],
    color:'#4A90D9', bg:'from-[#040a10] to-[#091520]',
  },
  {
    id:'tempo', name:'Tempo Traveller', tag:'Mid Groups', cap:'12–26 Seats',
    use:'Mid-size groups, pilgrimages, team outings.',
    feats:['Push-back Seats','Music System','Driver Cabin','Flexible Config'],
    color:'#4CAF82', bg:'from-[#040d08] to-[#081a0f]',
  },
  {
    id:'volvo', name:'Volvo Coach', tag:'Long Haul', cap:'45–55 Seats',
    use:'Long distance tours, interstate premium travel.',
    feats:['Semi-sleeper Option','Overhead Storage','Premium AC','Safety Glass'],
    color:'#9B59B6', bg:'from-[#0a0510] to-[#130820]',
  },
]

export default function Fleet() {
  const [active, setActive] = useState(0)
  const v = VEHICLES[active]

  return (
    <section id="fleet" className="py-20 md:py-28 bg-[#050D18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.65 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-0.5 bg-[#FFCB18] shrink-0" />
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase text-[#FFCB18]">Fleet System</span>
          </div>
          <h2 className="font-serif font-bold text-white mb-3" style={{ fontSize:'clamp(2rem,4vw,3.2rem)', lineHeight:1.1 }}>
            Mobility <em className="italic text-[#FFCB18]">Infrastructure.</em>
          </h2>
          <p className="text-[0.88rem] text-[#AEB6C2] leading-relaxed max-w-md">
            Modern, well-maintained vehicles for every group size — reliable, punctual, professional.
          </p>
        </motion.div>

        {/* Tabs — scrollable */}
        <div className="flex overflow-x-auto border-b border-white/7 mb-0">
          {VEHICLES.map((veh, i) => (
            <button
              key={veh.id}
              onClick={() => setActive(i)}
              className={`px-4 sm:px-6 py-3 text-[0.7rem] font-semibold tracking-[0.08em] uppercase whitespace-nowrap transition-all duration-200 border-b-2 shrink-0 ${
                active === i ? 'text-white' : 'text-[#AEB6C2] hover:text-white border-transparent'
              }`}
              style={{
                borderBottomColor: active === i ? veh.color : 'transparent',
                marginBottom: '-1px',
              }}
            >
              {veh.name.split(' ').slice(-1)[0]}
            </button>
          ))}
        </div>

        {/* Panel */}
        <AnimatePresence mode="wait">
          <motion.div key={v.id}
            initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-12 }} transition={{ duration:0.3 }}
            className={`bg-gradient-to-br ${v.bg} border border-white/7 border-t-0 grid grid-cols-1 lg:grid-cols-2`}
            style={{ borderTop: `3px solid ${v.color}` }}
          >
            {/* Left */}
            <div className="p-8 sm:p-10 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-white/7">
              <div className="absolute right-2 bottom-0 font-serif font-black opacity-[0.05] leading-none select-none pointer-events-none text-[8rem]"
                style={{ color:v.color }}>
                {v.name.split(' ')[0]}
              </div>
              <span className="inline-block text-[0.6rem] tracking-[0.18em] uppercase px-3 py-1 mb-5"
                style={{ background:`${v.color}18`, border:`1px solid ${v.color}35`, color:v.color }}>
                {v.tag}
              </span>
              <h3 className="font-serif font-bold text-white text-2xl sm:text-3xl mb-3">{v.name}</h3>
              <div className="flex items-center gap-2 mb-4">
                <Users size={14} style={{ color:v.color }} />
                <span className="text-[0.82rem] text-[#AEB6C2]">{v.cap}</span>
              </div>
              <p className="text-[0.88rem] text-[#AEB6C2] leading-relaxed max-w-sm">{v.use}</p>
            </div>

            {/* Right */}
            <div className="p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[0.6rem] tracking-[0.22em] uppercase text-[#AEB6C2] mb-4">Key Features</p>
                <div className="flex flex-col gap-2.5">
                  {v.feats.map(f => (
                    <div key={f} className="flex items-center gap-3 bg-black/20 border border-white/6 px-4 py-3">
                      <Shield size={13} style={{ color:v.color }} />
                      <span className="text-[0.83rem] text-white/80">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <a href="#contact">
                <button className="w-full flex items-center justify-center gap-2 font-bold text-[0.72rem] tracking-[0.1em] uppercase py-3.5 transition-all duration-200 hover:opacity-85"
                  style={{ background:v.color, color:'#010E33' }}>
                  Book This Vehicle <ArrowRight size={14} />
                </button>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
