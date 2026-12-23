import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { products, getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import useBreakpoint from '../lib/useBreakpoint'
import TransitionLink from './TransitionLink'

function FeaturedDesktopCard({ product, index, count, progress, reduced }) {
  const scale = useTransform(progress, [0, 1], [1, 1 - (count - 1 - index) * 0.025])
  const y = useTransform(progress, [0, 1], [0, -10])
  const brightness = useTransform(progress, [0, 1], [1, 0.9])
  return (
    <motion.article
      className={`sticky mb-8 grid h-[min(78svh,740px)] grid-cols-12 overflow-hidden rounded-[28px] ${index % 3 === 0 ? 'bg-cream' : index % 3 === 1 ? 'bg-white' : 'bg-butter/25'}`}
      style={{ top: `calc(88px + ${index * 16}px)`, scale: reduced ? 1 : scale, y: reduced ? 0 : y, filter: reduced ? undefined : brightness }}
    >
      <div className={`${index % 2 ? 'col-start-6 col-span-7' : 'col-span-7'} overflow-hidden`}>
        <motion.img src={product.images[0]} alt={product.name} loading="lazy" className="h-[112%] w-full -translate-y-[6%] object-cover" initial={{ clipPath: 'inset(0 0 100% 0 round 20px)' }} whileInView={{ clipPath: 'inset(0 0 0 0 round 20px)' }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.16,1,0.3,1] }} style={{ objectPosition: `${product.focal?.x ?? 50}% ${product.focal?.y ?? 55}%` }} />
      </div>
      <div className={`${index % 2 ? 'col-start-1 col-end-6 row-start-1' : 'col-span-5'} flex flex-col justify-center p-10`}>
        <span className="font-display text-[clamp(5rem,10vw,9rem)] leading-[0.75] text-caramel/90 italic">{String(index + 1).padStart(2, '0')}</span>
        <p className="label mt-6">{product.category}</p>
        <h3 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-tight">{product.name}</h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-warm-brown/60">{product.description}</p>
        <p className="mt-5 text-xs text-warm-brown/50">{product.priceLabel}</p>
        <div className="mt-7 flex items-center gap-5">
          <a href={getWhatsAppUrl(whatsappMessages.product(product.name))} target="_blank" rel="noreferrer" className="flex min-h-12 items-center rounded-full bg-cocoa px-6 text-sm text-ivory">Order on WhatsApp</a>
          <TransitionLink to="/creations" className="inline-flex items-center gap-2 text-sm">Details <ArrowRight size={15} /></TransitionLink>
        </div>
      </div>
    </motion.article>
  )
}

export default function FeaturedCreations() {
  const listRef = useRef(null)
  const ref = useRef(null)
  const headerInView = useInView(ref, { once: true, margin: '-60px' })
  const reduced = useReducedMotion()
  const { isMobile } = useBreakpoint()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] })
  const featured = products.filter((product) => product.featured && product.enabled).slice(0, 6)

  if (isMobile) {
    return (
      <section id="featured-creations" data-nav-theme="light" className="-mt-px rounded-t-[32px] bg-ivory pb-16 pt-14">
        <div ref={ref} className="px-4">
          <p className="label mb-3">OUR CREATIONS</p>
          <h2 className="font-display text-[clamp(2.25rem,10vw,3.25rem)] leading-[0.95]">A little difficult to resist.</h2>
        </div>
        <div className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 scrollbar-none" style={{ scrollbarWidth: 'none' }}>
          {featured.map((product, index) => (
            <article key={product.id} className={`flex h-[76svh] max-h-[620px] min-h-[520px] flex-none snap-center flex-col overflow-hidden rounded-[24px] ${index % 3 === 0 ? 'bg-cream' : index % 3 === 1 ? 'bg-white' : 'bg-butter/25'} w-[82vw]`}>
              <div className="h-[52svh] max-h-[360px] min-h-[260px] overflow-hidden">
                <img src={product.images[0]} alt={product.name} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: `${product.focal?.x ?? 50}% ${product.focal?.y ?? 55}%` }} />
              </div>
              <div className="flex min-h-0 flex-1 flex-col p-4">
                <span className="font-display text-[2.25rem] leading-none text-caramel italic">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-1 font-display text-[1.5rem] leading-tight">{product.name}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-warm-brown/60">{product.description}</p>
                <p className="mt-2 text-xs text-warm-brown/50">{product.priceLabel}</p>
                <div className="mt-auto grid grid-cols-[1fr_auto] gap-2">
                  <a href={getWhatsAppUrl(whatsappMessages.product(product.name))} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-center rounded-full bg-cocoa text-xs text-ivory">Order on WhatsApp</a>
                  <TransitionLink to="/creations" className="flex min-h-11 items-center px-3 text-xs">Details <ArrowRight className="ml-1" size={14} /></TransitionLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="featured-creations" data-nav-theme="light" className="-mt-px rounded-t-[32px] bg-ivory pb-24 pt-24">
      <div ref={ref} className="mx-auto mb-14 flex max-w-7xl items-end justify-between px-16">
        <div>
          <p className="label mb-3">OUR CREATIONS</p>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={headerInView ? { opacity: 1, y: 0 } : {}} className="font-display text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.95]">A little difficult to resist.</motion.h2>
        </div>
        <div className="text-right"><p className="mb-2 text-xs text-warm-brown/50">06 creations</p><TransitionLink to="/creations" className="inline-flex items-center gap-2 text-sm">See all <ArrowRight size={15} /></TransitionLink></div>
      </div>
      <div ref={listRef} className="mx-auto max-w-7xl px-16">
        {featured.map((product, index) => (
          <FeaturedDesktopCard key={product.id} product={product} index={index} count={featured.length} progress={scrollYProgress} reduced={reduced} />
        ))}
      </div>
    </section>
  )
}
