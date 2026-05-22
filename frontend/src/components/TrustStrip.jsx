import { motion } from 'framer-motion'

const CLIENTS = [
  'VIVO', 'Asian Paints', 'Bank of Baroda', 'Central Bank',
  'Rakuten', 'Persistent', 'Infosys BPM', 'Bajaj',
]

export default function TrustStrip() {
  return (
    <div className="bg-[#01174D]/15 border-y border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.p
          initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
          className="text-center text-[0.6rem] tracking-[0.28em] uppercase text-[#FFCB18] mb-7"
        >
          Trusted by Leading Brands Across India
        </motion.p>

        <div className="flex flex-wrap justify-center">
          {CLIENTS.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity:0, y:8 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: i * 0.06 }}
              className="px-5 sm:px-7 py-3 border-r border-white/5 last:border-r-0 cursor-default group"
            >
              <span
                className={`font-serif font-bold tracking-widest uppercase text-white/25 group-hover:text-[#FFCB18]/70 transition-colors duration-300 whitespace-nowrap ${
                  c.length > 8 ? 'text-[0.62rem]' : 'text-[0.8rem]'
                }`}
              >
                {c}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
