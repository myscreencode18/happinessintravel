import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV = [
  { label: 'What We Do',     href: '#offerings' },
  { label: 'Madhya Pradesh', href: '#mp' },
  { label: 'Our Work',       href: '#proof' },
  { label: 'Fleet',          href: '#fleet' },
  { label: 'Associates',     href: '#associates' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-[#050d18]/95 backdrop-blur-xl border-b border-[#FFCB18]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between h-[70px]">

        {/* Logo */}
        <a href="/" className="flex items-center gap-3 shrink-0">
          <div
            className="w-9 h-9 flex items-center justify-center shrink-0"
            style={{ background: '#FFCB18', clipPath: 'polygon(0 0, 82% 0, 100% 100%, 0 100%)' }}
          >
            <span className="font-serif font-bold text-base text-[#010E33]">H</span>
          </div>
          <div>
            <p className="font-serif font-bold text-[1rem] text-white leading-tight">Happiness Plan</p>
            <p className="text-[0.5rem] tracking-[0.22em] text-[#FFCB18] uppercase mt-[1px]">Movement, Managed.</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map(n => (
            <a
              key={n.label}
              href={n.href}
              className="text-[0.78rem] text-[#AEB6C2] tracking-wide hover:text-[#FFCB18] transition-colors duration-200"
            >
              {n.label}
            </a>
          ))}
          <a href="#contact">
            <button className="bg-[#FFCB18] text-[#010E33] font-bold text-[0.7rem] tracking-[0.1em] uppercase px-5 py-2.5 hover:bg-white transition-all duration-200 hover:-translate-y-px">
              Plan Now
            </button>
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-[#FFCB18] p-1"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#050d18]/98 border-t border-white/5"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
              {NAV.map(n => (
                <a
                  key={n.label}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="text-[0.88rem] text-[#AEB6C2] py-3 border-b border-white/5 hover:text-white transition-colors"
                >
                  {n.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="mt-3">
                <button className="w-full bg-[#FFCB18] text-[#010E33] font-bold text-[0.75rem] tracking-[0.1em] uppercase py-3 hover:bg-white transition-colors">
                  Plan Now
                </button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
