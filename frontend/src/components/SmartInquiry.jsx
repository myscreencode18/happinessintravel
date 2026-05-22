import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, Globe, Bus, ArrowRight, Check } from 'lucide-react'
import axios from 'axios'

const TYPES = [
  { id:'corporate', label:'Corporate Event', Icon:Building2 },
  { id:'travel',    label:'Group Travel',    Icon:Globe },
  { id:'fleet',     label:'Fleet Booking',   Icon:Bus },
]
const STEPS = ['Planning Type','Event Details','Your Contact']

function Input({ label, textarea, ...props }) {
  const [focused, setFocused] = useState(false)
  const base = `w-full bg-[#01174D]/15 text-white text-[0.88rem] px-4 py-3.5 outline-none transition-colors duration-200 font-[DM_Sans]`
  const border = focused ? 'border border-[#FFCB18]/50' : 'border border-white/7'
  return (
    <div>
      <label className="block text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-[#FFCB18] mb-2">{label}</label>
      {textarea
        ? <textarea {...props} rows={3} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} className={`${base} ${border} resize-y`} />
        : <input {...props} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} className={`${base} ${border}`} />
      }
    </div>
  )
}

export default function SmartInquiry() {
  const [step, setStep]       = useState(0)
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)
  const [err, setErr]         = useState('')
  const [form, setForm]       = useState({ type:'', location:'', groupSize:'', date:'', name:'', email:'', phone:'', message:'' })
  const set = (k,v) => setForm(p => ({...p,[k]:v}))

  const submit = async () => {
    setLoading(true); setErr('')
    try { await axios.post('/api/inquiry', form); setDone(true) }
    catch { setErr('Something went wrong. Please try WhatsApp instead.') }
    finally { setLoading(false) }
  }

  if (done) return (
    <section id="contact" className="py-20 md:py-28 bg-[#050D18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <motion.div initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:'spring' }}>
          <div className="w-18 h-18 rounded-full bg-[#FFCB18]/10 border-2 border-[#FFCB18] flex items-center justify-center mx-auto mb-8"
            style={{ width:72, height:72 }}>
            <Check size={30} className="text-[#FFCB18]" />
          </div>
          <h2 className="font-serif font-bold text-white text-3xl sm:text-4xl mb-4">We'll Be In Touch.</h2>
          <p className="text-[0.9rem] text-[#AEB6C2] leading-relaxed max-w-sm mx-auto mb-8">
            Inquiry received. Our team will contact you within 2 hours during business hours.
          </p>
          <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
            <button className="bg-[#FFCB18] text-[#010E33] font-bold text-[0.72rem] tracking-[0.1em] uppercase px-7 py-3.5 hover:bg-white transition-colors">
              Quick Chat on WhatsApp
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  )

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#050D18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.65 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-7 h-0.5 bg-[#FFCB18]" />
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase text-[#FFCB18]">Smart Inquiry</span>
            <div className="w-7 h-0.5 bg-[#FFCB18]" />
          </div>
          <h2 className="font-serif font-bold text-white" style={{ fontSize:'clamp(2rem,4vw,3.2rem)', lineHeight:1.1 }}>
            Let's Plan Your <em className="italic text-[#FFCB18]">Next Movement.</em>
          </h2>
        </motion.div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-0 mb-12 overflow-x-auto pb-1">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center shrink-0">
              <div className={`flex items-center gap-2 px-3 sm:px-5 py-2.5 border-b-2 transition-all duration-200 ${
                i===step ? 'border-[#FFCB18]' : 'border-transparent'
              }`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[0.6rem] font-bold shrink-0 transition-all ${
                  i<step ? 'bg-[#FFCB18] text-[#010E33]' :
                  i===step ? 'bg-[#FFCB18]/15 border border-[#FFCB18] text-[#FFCB18]' :
                  'bg-white/5 text-white/25'
                }`}>
                  {i < step ? <Check size={10}/> : i+1}
                </span>
                <span className={`text-[0.68rem] tracking-[0.07em] uppercase font-semibold hidden sm:block ${i===step ? 'text-white' : 'text-white/30'}`}>{s}</span>
              </div>
              {i<STEPS.length-1 && <div className="w-6 h-px bg-white/8 shrink-0"/>}
            </div>
          ))}
        </div>

        {/* Form content */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">

            {/* Step 0 */}
            {step===0 && (
              <motion.div key="s0" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:0.28}}>
                <p className="text-center text-[0.88rem] text-[#AEB6C2] mb-8">What are you planning?</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {TYPES.map(t => {
                    const Icon = t.Icon; const sel = form.type===t.id
                    return (
                      <motion.button key={t.id} whileHover={{scale:1.02}} whileTap={{scale:0.97}}
                        onClick={()=>{set('type',t.id);setStep(1)}}
                        className={`flex flex-col items-center gap-4 p-8 transition-all duration-200 cursor-pointer ${
                          sel ? 'bg-[#FFCB18]/8 border border-[#FFCB18]' : 'bg-[#01174D]/20 border border-white/7 hover:border-white/15'
                        }`}
                      >
                        <div className={`w-14 h-14 flex items-center justify-center transition-all ${sel ? 'bg-[#FFCB18]/15' : 'bg-white/4'}`}>
                          <Icon size={24} className={sel ? 'text-[#FFCB18]' : 'text-[#AEB6C2]'} />
                        </div>
                        <span className={`font-serif text-[1.05rem] ${sel ? 'text-white' : 'text-[#AEB6C2]'}`}>{t.label}</span>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 1 */}
            {step===1 && (
              <motion.div key="s1" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:0.28}}>
                <p className="text-center text-[0.88rem] text-[#AEB6C2] mb-8">Tell us about your plan.</p>
                <div className="flex flex-col gap-5 mb-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Destination" placeholder="e.g. Dubai, Kanha, Singapore" value={form.location} onChange={e=>set('location',e.target.value)} />
                    <Input label="Group Size" placeholder="e.g. 50 people" value={form.groupSize} onChange={e=>set('groupSize',e.target.value)} />
                  </div>
                  <Input label="Planned Date" placeholder="e.g. September 2025" value={form.date} onChange={e=>set('date',e.target.value)} />
                </div>
                <div className="flex gap-3">
                  <button onClick={()=>setStep(0)} className="flex items-center gap-2 bg-transparent text-white text-[0.72rem] font-semibold tracking-[0.1em] uppercase px-6 py-3.5 border border-white/20 hover:border-white/40 transition-colors">
                    Back
                  </button>
                  <button onClick={()=>setStep(2)} disabled={!form.location}
                    className={`flex-1 flex items-center justify-center gap-2 bg-[#FFCB18] text-[#010E33] font-bold text-[0.72rem] tracking-[0.1em] uppercase py-3.5 hover:bg-white transition-all ${!form.location?'opacity-40 cursor-not-allowed':''}`}>
                    Continue <ArrowRight size={15}/>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2 */}
            {step===2 && (
              <motion.div key="s2" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:0.28}}>
                <p className="text-center text-[0.88rem] text-[#AEB6C2] mb-8">How should we reach you?</p>
                <div className="flex flex-col gap-5 mb-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Your Name" placeholder="Full name" value={form.name} onChange={e=>set('name',e.target.value)} />
                    <Input label="Phone / WhatsApp" placeholder="+91 98765 43210" value={form.phone} onChange={e=>set('phone',e.target.value)} />
                  </div>
                  <Input label="Email Address" type="email" placeholder="you@company.com" value={form.email} onChange={e=>set('email',e.target.value)} />
                  <Input label="Additional Notes (Optional)" textarea placeholder="Any specific requirements..." value={form.message} onChange={e=>set('message',e.target.value)} />
                </div>
                {err && <p className="text-red-400 text-[0.82rem] text-center mb-4">{err}</p>}
                <div className="flex gap-3">
                  <button onClick={()=>setStep(1)} className="flex items-center gap-2 bg-transparent text-white text-[0.72rem] font-semibold tracking-[0.1em] uppercase px-6 py-3.5 border border-white/20 hover:border-white/40 transition-colors">
                    Back
                  </button>
                  <button onClick={submit} disabled={loading||!form.name||!form.phone}
                    className={`flex-1 flex items-center justify-center gap-2 bg-[#FFCB18] text-[#010E33] font-bold text-[0.72rem] tracking-[0.1em] uppercase py-3.5 hover:bg-white transition-all ${(loading||!form.name||!form.phone)?'opacity-40 cursor-not-allowed':''}`}>
                    {loading ? <span className="anim-spin inline-block w-4 h-4 border-2 border-[#010E33] border-t-transparent rounded-full"/> : null}
                    {loading ? 'Sending…' : <><ArrowRight size={15}/> Submit Inquiry</>}
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
