import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { classes as classesData, getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import useBreakpoint from '../lib/useBreakpoint'
import FallbackImage from './ui/FallbackImage'
import TransitionLink from './TransitionLink'

export default function ClassPreview() {
  const [active, setActive] = useState(null)
  const { canHover } = useBreakpoint()
  const enabled = classesData.filter((item) => item.enabled)
  const pointerX = useSpring(useMotionValue(0), { stiffness: 420, damping: 38, mass: 0.55 })
  const pointerY = useSpring(useMotionValue(0), { stiffness: 420, damping: 38, mass: 0.55 })

  const movePreview = (event) => {
    const previewWidth = Math.min(240, window.innerWidth - 32)
    const previewHeight = Math.min(320, window.innerHeight - 32)
    pointerX.set(Math.max(16, Math.min(event.clientX + 24, window.innerWidth - previewWidth - 16)))
    pointerY.set(Math.max(16, Math.min(event.clientY + 20, window.innerHeight - previewHeight - 16)))
  }

  return (
    <section data-nav-theme="dark" className="relative bg-cocoa px-4 py-20 text-ivory md:px-16 md:py-section">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.25em] text-butter/70">LEARN WITH US</p>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.95]">Want to make it yourself?</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <TransitionLink to="/classes" className="flex min-h-12 items-center gap-2 rounded-full bg-ivory px-6 text-sm text-cocoa">Explore classes <ArrowRight size={15} /></TransitionLink>
          <a href={getWhatsAppUrl(whatsappMessages.classes)} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-2 rounded-full border border-ivory/30 px-6 text-sm"><MessageCircle size={15} /> Ask on WhatsApp</a>
        </div>
        <div
          className="relative mt-12 divide-y divide-ivory/15"
          onMouseLeave={() => setActive(null)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null) }}
        >
          {enabled.map((item, index) => (
            <div
              key={item.id}
              role="group"
              tabIndex={0}
              aria-label={`Preview ${item.title}`}
              onMouseEnter={(event) => { if (canHover) { setActive(index); movePreview(event) } }}
              onMouseMove={(event) => { if (canHover) movePreview(event) }}
              onFocus={(event) => {
                setActive(index)
                if (!canHover) {
                  const bounds = event.currentTarget.getBoundingClientRect()
                  pointerX.set(Math.max(16, window.innerWidth - 256))
                  pointerY.set(Math.max(16, Math.min(bounds.top + bounds.height / 2 - 160, window.innerHeight - 336)))
                }
              }}
              className="grid min-h-[88px] cursor-default grid-cols-[48px_1fr_auto] items-center text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-butter md:grid-cols-[96px_1fr_240px_44px]"
            >
              <span className="font-display text-[2.25rem] italic text-caramel md:text-[5rem]">0{index + 1}</span>
              <span className="font-display text-xl md:text-[clamp(1.75rem,3.6vw,3.25rem)]">{item.title}</span>
              <span className="hidden text-xs text-ivory/60 md:block">{item.level} · {item.format}</span>
              <ArrowRight className={`justify-self-end transition-transform duration-300 ${active === index ? 'translate-x-1 text-butter' : ''}`} size={18} />
              <AnimatePresence initial={false}>
                {!canHover && active === index && (
                  <motion.div className="col-span-3 mt-1 overflow-hidden pb-5" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                    <FallbackImage src={item.image} alt={item.title} loading="lazy" className="aspect-[16/10] w-full rounded-[16px] object-cover" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && enabled[active] && (
          <motion.div
            key="class-image-cursor"
            className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-[320px] w-[240px] overflow-hidden rounded-[18px] border border-ivory/20 bg-cream shadow-[0_24px_80px_rgba(0,0,0,.36)] md:block"
            style={{ x: pointerX, y: pointerY }}
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.96, rotate: 2 }}
            transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={enabled[active].id} className="h-full w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <FallbackImage src={enabled[active].image} alt={enabled[active].title} loading="lazy" className="h-full w-full object-cover" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
