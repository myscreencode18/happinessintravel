import { motion } from 'framer-motion'

const CLIENTS = [
  'VIVO','Asian Paints','Bank of Baroda','Central Bank',
  'Rakuten','Persistent','Infosys BPM','Bajaj',
]

const ASSOC = [
  { name:'IATO', full:'Indian Association of Tour Operators', x:50, y:42 },
  { name:'TAAI', full:'Travel Agents Association of India',   x:22, y:28 },
  { name:'PATA', full:'Pacific Asia Travel Association',     x:78, y:28 },
  { name:'MSME', full:'Ministry of MSME',                    x:26, y:72 },
  { name:'MP Tourism', full:'MP Tourism Board',              x:74, y:72 },
]

const LINES = [[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[2,4],[3,4]]

export default function Associates() {
  return (
    <section id="associates" className="py-20 md:py-28 bg-[#07101F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.65 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-0.5 bg-[#FFCB18] shrink-0" />
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase text-[#FFCB18]">Clients & Associates</span>
          </div>
          <h2 className="font-serif font-bold text-white" style={{ fontSize:'clamp(2rem,4vw,3.2rem)', lineHeight:1.1 }}>
            Across Industries.{' '}
            <em className="italic text-[#FFCB18]">Across Borders.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-start">

          {/* Client grid */}
          <div>
            <p className="text-[0.6rem] tracking-[0.24em] uppercase text-[#FFCB18] mb-5">Our Clients</p>
            <div className="grid grid-cols-4 border border-white/7">
              {CLIENTS.map((c, i) => (
                <motion.div
                  key={c}
                  initial={{ opacity:0 }} whileInView={{ opacity:1 }}
                  viewport={{ once:true }} transition={{ delay:i*0.07 }}
                  className={`flex items-center justify-center p-4 sm:p-5 cursor-default hover:bg-[#FFCB18]/5 transition-colors duration-200
                    ${(i+1)%4!==0 ? 'border-r border-white/7' : ''}
                    ${i<4 ? 'border-b border-white/7' : ''}
                  `}
                >
                  <span
                    className={`font-serif font-bold tracking-widest uppercase text-center text-white/25 hover:text-[#FFCB18]/70 transition-colors duration-250 leading-tight ${
                      c.length > 8 ? 'text-[0.55rem]' : 'text-[0.72rem]'
                    }`}
                  >
                    {c}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Network viz */}
          <div>
            <p className="text-[0.6rem] tracking-[0.24em] uppercase text-[#FFCB18] mb-5">Industry Associations</p>
            <div className="relative bg-[#01174D]/20 border border-white/7" style={{ height: 260 }}>
              <svg viewBox="0 0 400 260" className="absolute inset-0 w-full h-full">
                {LINES.map(([a, b], i) => {
                  const A = ASSOC[a], B = ASSOC[b]
                  return (
                    <motion.line key={i}
                      x1={A.x * 4} y1={A.y * 2.6}
                      x2={B.x * 4} y2={B.y * 2.6}
                      stroke="#FFCB18" strokeWidth="0.5" strokeOpacity="0.2"
                      initial={{ opacity:0 }} whileInView={{ opacity:1 }}
                      viewport={{ once:true }} transition={{ delay:0.3 + i*0.1 }}
                    />
                  )
                })}
                {ASSOC.map((a, i) => {
                  const cx = a.x * 4, cy = a.y * 2.6
                  return (
                    <g key={a.name}>
                      <motion.circle cx={cx} cy={cy} r="30"
                        fill="rgba(1,23,77,0.75)" stroke="#FFCB18" strokeWidth="0.7" strokeOpacity="0.3"
                        initial={{ scale:0 }} whileInView={{ scale:1 }}
                        viewport={{ once:true }}
                        transition={{ delay:0.4+i*0.1, type:'spring', stiffness:160 }}
                        style={{ transformOrigin:`${cx}px ${cy}px` }}
                      />
                      <motion.text x={cx} y={cy+1}
                        textAnchor="middle" dominantBaseline="middle"
                        fill="#FFCB18" fontSize="7" fontWeight="700"
                        fontFamily="DM Sans" letterSpacing="0.5"
                        initial={{ opacity:0 }} whileInView={{ opacity:1 }}
                        viewport={{ once:true }} transition={{ delay:0.6+i*0.1 }}
                      >
                        {a.name}
                      </motion.text>
                    </g>
                  )
                })}
              </svg>
            </div>
            <div className="mt-4 space-y-1.5">
              {ASSOC.map(a => (
                <p key={a.name} className="text-[0.68rem] text-white/25">
                  <span className="text-[#FFCB18]/50 font-semibold">{a.name}</span> — {a.full}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
