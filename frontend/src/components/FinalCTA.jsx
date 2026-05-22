import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="relative py-28 md:py-40 bg-gradient-to-br from-[#010E33] via-[#020B28] to-[#010E33] overflow-hidden">
      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-[#FFCB18]/18" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(255,203,24,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* Watermark text */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none">
        <span className="font-serif font-black text-[#FFCB18] opacity-[0.025] whitespace-nowrap"
          style={{ fontSize:'clamp(5rem,14vw,14rem)' }}>
          MOVEMENT
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <motion.div
          initial={{ opacity:0, y:32 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:0.8 }}
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-7 h-0.5 bg-[#FFCB18]" />
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase text-[#FFCB18]">Ready to Begin?</span>
            <div className="w-7 h-0.5 bg-[#FFCB18]" />
          </div>

          <h2 className="font-serif font-bold text-white leading-[1.08] mb-5"
            style={{ fontSize:'clamp(2.6rem,6vw,5rem)' }}>
            Let's Plan Your<br />
            <em className="italic text-[#FFCB18]">Next Movement.</em>
          </h2>

          <p className="text-[0.9rem] text-[#AEB6C2] leading-relaxed max-w-md mx-auto mb-10">
            From the first call to the final moment — we manage every detail so you can focus on what matters.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <a href="#contact">
              <button className="flex items-center gap-2 bg-[#FFCB18] text-[#010E33] font-bold text-[0.78rem] tracking-[0.1em] uppercase px-8 py-4 hover:bg-white transition-all duration-200 hover:-translate-y-0.5">
                Corporate Event <ArrowRight size={16} />
              </button>
            </a>
            <a href="#contact">
              <button className="flex items-center gap-2 bg-transparent text-white text-[0.78rem] tracking-[0.1em] uppercase px-8 py-4 border border-white/25 hover:border-[#FFCB18] hover:text-[#FFCB18] transition-all duration-200">
                Group Travel
              </button>
            </a>
          </div>

          {/* WhatsApp inline */}
          <a
            href="https://wa.me/919999999999?text=Hi, I want to plan with Happiness Plan"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.12em] uppercase text-white/30 hover:text-[#FFCB18]/70 transition-colors duration-250"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Quick Discuss on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
