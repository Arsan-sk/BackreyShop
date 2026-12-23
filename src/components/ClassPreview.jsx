import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { classes as classesData, getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import useBreakpoint from '../lib/useBreakpoint'
import TransitionLink from './TransitionLink'

export default function ClassPreview() {
  const [open, setOpen] = useState(0)
  const { isMobile } = useBreakpoint()
  const enabled = classesData.filter((item) => item.enabled)

  return (
    <section data-nav-theme="dark" className="bg-cocoa px-4 py-20 text-ivory md:px-16 md:py-section">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.25em] text-butter/70">LEARN WITH US</p>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.95]">Want to make it yourself?</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <TransitionLink to="/classes" className="flex min-h-12 items-center gap-2 rounded-full bg-ivory px-6 text-sm text-cocoa">Explore classes <ArrowRight size={15} /></TransitionLink>
          <a href={getWhatsAppUrl(whatsappMessages.classes)} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-2 rounded-full border border-ivory/30 px-6 text-sm"><MessageCircle size={15} /> Ask on WhatsApp</a>
        </div>
        <div className="mt-12 divide-y divide-ivory/15">
          {enabled.map((item, index) => (
            <div key={item.id}>
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)} className="grid w-full min-h-[88px] grid-cols-[48px_1fr_auto] items-center text-left md:grid-cols-[96px_1fr_240px_44px]">
                <span className="font-display text-[2.25rem] italic text-caramel md:text-[5rem]">0{index + 1}</span>
                <span className="font-display text-xl md:text-[clamp(1.75rem,3.6vw,3.25rem)]">{item.title}</span>
                <span className="hidden text-xs text-ivory/60 md:block">{item.level} · {item.format}</span>
                <ArrowRight className={`justify-self-end transition-transform ${open === index ? 'rotate-90' : ''}`} size={18} />
              </button>
              <motion.div initial={false} animate={{ gridTemplateRows: open === index ? '1fr' : '0fr' }} className="grid transition-[grid-template-rows] duration-500">
                <div className="overflow-hidden">
                  {isMobile ? (
                    <div className="pb-6">
                      <img src={item.image} alt={item.title} loading="lazy" className="aspect-[16/10] w-full rounded-[18px] object-cover" />
                      <p className="mt-4 text-sm leading-relaxed text-ivory/70">{item.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">{item.topics.map((topic) => <span key={topic} className="rounded-full border border-ivory/15 px-3 py-2 text-[11px]">{topic}</span>)}</div>
                      <a href={getWhatsAppUrl(whatsappMessages.classes)} target="_blank" rel="noreferrer" className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm"><MessageCircle size={16} /> Enquire on WhatsApp</a>
                    </div>
                  ) : (
                    <div className="grid grid-cols-[240px_1fr] gap-8 pb-8">
                      <img src={item.image} alt={item.title} loading="lazy" className="h-[320px] w-[240px] rounded-[18px] object-cover" />
                      <div><p className="max-w-xl text-sm leading-relaxed text-cocoa/70">{item.description}</p><div className="mt-5 flex flex-wrap gap-2">{item.topics.map((topic) => <span key={topic} className="rounded-full border border-cocoa/15 px-3 py-2 text-xs text-cocoa">{topic}</span>)}</div></div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
