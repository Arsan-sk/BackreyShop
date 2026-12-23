import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../data/siteData'
import FallbackImage from './ui/FallbackImage'

export default function CategoryShowcase() {
  const enabled = categories.filter((category) => category.enabled).sort((a, b) => a.order - b.order)
  const [active, setActive] = useState(1)
  const touchStart = useRef(null)
  const reduced = useReducedMotion()
  const changeActive = (direction) => setActive((current) => (current + direction + enabled.length) % enabled.length)

  return (
    <section className="section-padding bg-cream py-16 md:py-section" id="categories" data-nav-theme="light">
      <div className="mx-auto max-w-7xl">
        <p className="label mb-3">WHAT WE MAKE</p>
        <h2 className="font-display max-w-3xl text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.95] text-cocoa">
          Something for every celebration.
        </h2>

        <div className="mt-10 hidden h-[min(78svh,720px)] gap-2 lg:flex" role="tablist" aria-label="Cake categories">
          {enabled.map((category, index) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active === index}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`relative overflow-hidden rounded-[20px] text-left transition-[flex] duration-[800ms] ease-[cubic-bezier(.16,1,.3,1)] ${active === index ? 'flex-[5.2]' : 'flex-1'}`}
            >
              <FallbackImage src={category.image} alt={category.name} className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${active === index ? 'scale-100 brightness-100' : 'scale-105 brightness-[.78] saturate-[.85]'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa/75 via-transparent to-cocoa/10" />
              {active !== index ? (
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium uppercase tracking-[.16em] text-ivory [writing-mode:vertical-rl] [rotate:180deg]">{category.name}</div>
              ) : (
                <div className="absolute bottom-7 left-7 right-7 text-ivory">
                  <p className="mb-2 text-[10px] tracking-[.2em] opacity-70">0{index + 1}</p>
                  <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none">{category.name}</h3>
                  <p className="mt-3 font-display italic text-butter">{category.phrase}</p>
                  <Link to={`/creations?category=${category.id}`} className="mt-5 inline-flex items-center gap-2 text-sm">Explore <ArrowRight size={15} /></Link>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-2xl lg:hidden">
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-cocoa shadow-[0_22px_60px_rgba(42,33,28,.16)] [touch-action:pan-y]"
            onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX }}
            onTouchEnd={(event) => {
              if (touchStart.current === null) return
              const distance = event.changedTouches[0].clientX - touchStart.current
              if (Math.abs(distance) > 48) changeActive(distance < 0 ? 1 : -1)
              touchStart.current = null
            }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Cake categories"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div key={enabled[active].id} className="absolute inset-0" initial={{ opacity: 0, scale: reduced ? 1 : 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0.01 : 0.24, ease: [0.23, 1, 0.32, 1] }}>
                <FallbackImage src={enabled[active].image} alt={enabled[active].alt || enabled[active].name} className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-cocoa/90 via-cocoa/15 to-cocoa/10" />
                <div className="absolute bottom-5 left-5 right-5 text-ivory sm:bottom-7 sm:left-7 sm:right-7">
                  <p className="mb-2 text-[10px] tracking-[.2em] text-butter">0{active + 1} / 0{enabled.length}</p>
                  <h3 className="font-display text-[clamp(1.8rem,8vw,2.7rem)] leading-none">{enabled[active].name}</h3>
                  <p className="mt-2 max-w-sm font-display text-sm italic text-ivory/85 sm:text-base">{enabled[active].phrase}</p>
                  <Link to={`/creations?category=${enabled[active].id}`} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-ivory px-5 text-xs font-medium text-cocoa">Explore this collection <ArrowRight size={14} /></Link>
                </div>
              </motion.div>
            </AnimatePresence>
            <button type="button" aria-label="Previous category" onClick={() => changeActive(-1)} className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ivory/35 bg-cocoa/35 text-ivory backdrop-blur-sm active:scale-95 sm:left-5"><ArrowLeft size={18} /></button>
            <button type="button" aria-label="Next category" onClick={() => changeActive(1)} className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ivory/35 bg-cocoa/35 text-ivory backdrop-blur-sm active:scale-95 sm:right-5"><ArrowRight size={18} /></button>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2" aria-label="Choose a cake category">
            {enabled.map((category, index) => (
              <button key={category.id} type="button" aria-label={`Show ${category.name}`} aria-current={active === index ? 'true' : undefined} onClick={() => setActive(index)} className={`h-2 rounded-full transition-[width,background-color] duration-200 ${active === index ? 'w-7 bg-caramel' : 'w-2 bg-cocoa/20'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
