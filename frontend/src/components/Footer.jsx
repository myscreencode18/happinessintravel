import { motion } from 'framer-motion'
import { MapPin, Phone, Mail } from 'lucide-react'

const LINKS = {
  Services: ['Corporate Events','Group Travel','Fleet Booking','MP Circuits','International Tours'],
  Destinations: ['Kanha & Bandhavgarh','Gwalior & Orchha','Dubai','Singapore','Bali'],
  Company: ['About Us','Our Fleet','Associations','Privacy Policy','Terms of Service'],
}

const SOCIAL = [
  {
    label:'Instagram',
    svg:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/></svg>,
  },
  {
    label:'X / Twitter',
    svg:<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  },
  {
    label:'LinkedIn',
    svg:<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#010818] border-t border-white/4">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-20">

        {/* Main grid: brand col + 3 link cols */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

          {/* Brand — spans 2 cols on lg */}
          <div className="col-span-2 lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 flex items-center justify-center shrink-0"
                style={{ background:'#FFCB18', clipPath:'polygon(0 0, 82% 0, 100% 100%, 0 100%)' }}>
                <span className="font-serif font-bold text-[1rem] text-[#010E33]">H</span>
              </div>
              <div>
                <p className="font-serif font-bold text-[1.05rem] text-white leading-tight">Happiness Plan</p>
                <p className="text-[0.52rem] tracking-[0.22em] text-[#FFCB18] uppercase mt-0.5">Movement, Managed.</p>
              </div>
            </div>

            <p className="text-[0.83rem] text-white/32 leading-relaxed max-w-xs mb-6">
              End-to-end corporate event planning, curated group travel, and fleet logistics — executed with precision across India and beyond.
            </p>

            <div className="flex flex-col gap-3 mb-7">
              {[
                { Icon:MapPin, text:'Indore, Madhya Pradesh, India' },
                { Icon:Phone, text:'+91 99999 99999' },
                { Icon:Mail, text:'hello@happinessplan.in' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={13} className="text-[#FFCB18] shrink-0" />
                  <span className="text-[0.78rem] text-white/38">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2.5">
              {SOCIAL.map(({ label, svg }) => (
                <motion.a key={label} href="#" aria-label={label}
                  whileHover={{ scale:1.08 }}
                  className="w-9 h-9 flex items-center justify-center border border-white/10 text-white/38 hover:border-[#FFCB18] hover:text-[#FFCB18] transition-all duration-200"
                >
                  {svg}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title} className="col-span-1">
              <p className="text-[0.6rem] tracking-[0.22em] uppercase text-[#FFCB18] mb-5">{title}</p>
              <ul className="flex flex-col gap-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#"
                      className="text-[0.8rem] text-white/32 hover:text-white transition-colors duration-200 leading-none"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/4">
          <span className="text-[0.72rem] text-white/18 order-last sm:order-first">
            © 2024 Happiness Plan. All rights reserved.
          </span>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-[0.68rem] text-white/18 tracking-wide">Available for new bookings</span>
          </div>
          <div className="flex gap-5">
            {['IATO','TAAI','PATA','MSME'].map(b => (
              <span key={b} className="text-[0.6rem] text-white/18 tracking-[0.1em]">{b}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
