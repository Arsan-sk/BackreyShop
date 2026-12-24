import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, useReducedMotion, useMotionValueEvent } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { products, getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import useBreakpoint from '../lib/useBreakpoint'
import TransitionLink from './TransitionLink'

function CreationImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div role="img" aria-label={`${alt} image unavailable`} className={`relative grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_25%,#fffaf1_0%,#ead7b5_100%)] ${className}`}>
        <span aria-hidden="true" className="absolute left-[18%] top-[18%] h-2 w-2 rounded-full bg-white/70" />
        <span aria-hidden="true" className="absolute right-[20%] top-[32%] h-1.5 w-1.5 rounded-full bg-caramel/50" />
        <div aria-hidden="true" className="relative mt-6 h-[42%] w-[58%] rounded-t-[40%] bg-gradient-to-b from-[#fff8ed] to-[#dfc4a0] shadow-[0_16px_30px_rgba(76,50,32,.16)]">
          <span className="absolute -bottom-[18%] left-[-8%] h-[26%] w-[116%] rounded-[50%] bg-caramel/75" />
          <span className="absolute left-1/2 top-[-22%] h-[30%] w-[30%] -translate-x-1/2 rounded-full bg-berry/70" />
          <span className="absolute -bottom-[31%] left-[-19%] h-3 w-[138%] rounded-full bg-white/75" />
        </div>
        <span className="absolute bottom-3 left-3 right-3 text-center text-[9px] font-medium uppercase tracking-[.18em] text-cocoa/50">Fresh from our kitchen</span>
      </div>
    )
  }
  return <img src={src} onError={() => setFailed(true)} alt={alt} loading="lazy" decoding="async" className={className} />
}

function FeaturedDesktopCard({ product, index, count, progress, reduced }) {
  const image = product.imageUrl || product.images[0]
  const scale = useTransform(progress, [0, 1], [1, 1 - (count - 1 - index) * 0.025])
  const y = useTransform(progress, [0, 1], [0, -10])
  const surface = index % 3 === 0 ? 'bg-cream' : index % 3 === 1 ? 'bg-white' : 'bg-[#f1e1c5]'
  return (
    <motion.article
      className={`sticky mb-8 grid h-[min(78svh,740px)] grid-cols-12 overflow-hidden rounded-[28px] ${surface}`}
      style={{ top: `calc(88px + ${index * 16}px)`, scale: reduced ? 1 : scale, y: reduced ? 0 : y }}
    >
      <div className={`${index % 2 ? 'col-start-6 col-span-7' : 'col-span-7'} overflow-hidden`}>
        <CreationImage src={image} alt={product.name} className="h-[112%] w-full -translate-y-[6%] object-cover" />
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

function MobileStackCard({ product, index, count, progress, active, reduced }) {
  const start = Math.max(0, index - 1) / Math.max(1, count - 1)
  const end = Math.max(1, index) / Math.max(1, count - 1)
  const transform = useTransform(progress, [start, end], ['translateY(105%)', 'translateY(0%)'])
  const surface = index % 3 === 0 ? 'bg-cream' : index % 3 === 1 ? 'bg-white' : 'bg-[#f1e1c5]'
  return (
    <motion.article
      aria-hidden={!active}
      style={{ top: `${index * 5}px`, zIndex: index + 1, transform: index === 0 || reduced ? 'none' : transform, pointerEvents: active ? 'auto' : 'none' }}
      className={`absolute inset-x-0 bottom-0 flex flex-col overflow-hidden rounded-[24px] shadow-[0_18px_50px_rgba(42,33,28,.12)] ${surface}`}
    >
      <div className="h-[38%] min-h-[120px] shrink-0 overflow-hidden">
        <CreationImage src={product.imageUrl || product.images[0]} alt={product.name} className="h-full w-full object-cover" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="pt-1 font-display text-2xl leading-none text-caramel italic">{String(index + 1).padStart(2, '0')}</span>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-[clamp(1.35rem,6vw,1.75rem)] leading-tight">{product.name}</h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-warm-brown/65">{product.description}</p>
            <p className="mt-3 text-xs text-warm-brown/55">{product.priceLabel}</p>
          </div>
        </div>
        <a tabIndex={active ? 0 : -1} href={getWhatsAppUrl(whatsappMessages.product(product.name))} target="_blank" rel="noreferrer" className="mt-auto flex min-h-12 items-center justify-center rounded-full bg-cocoa px-4 text-sm text-ivory">Order on WhatsApp</a>
      </div>
    </motion.article>
  )
}

function MobileFeaturedCreations({ featured, reduced }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const next = Math.min(featured.length - 1, Math.round(progress * (featured.length - 1)))
    setActive((current) => current === next ? current : next)
  })

  if (reduced) {
    return (
      <section id="featured-creations" data-nav-theme="light" className="-mt-px rounded-t-[32px] bg-ivory px-4 pb-16 pt-14 sm:px-6">
        <p className="label mb-3">OUR CREATIONS</p>
        <h2 className="font-display text-[clamp(2.25rem,10vw,3.25rem)] leading-[0.95]">A little difficult to resist.</h2>
        <div className="mt-5 space-y-6">
          {featured.map((product, index) => <div key={product.id} className="overflow-hidden rounded-[24px] bg-cream"><CreationImage src={product.imageUrl || product.images[0]} alt={product.name} className="aspect-[16/10] w-full object-cover" /><div className="p-5"><h3 className="font-display text-2xl">{product.name}</h3><p className="mt-2 text-sm">{product.description}</p><a href={getWhatsAppUrl(whatsappMessages.product(product.name))} className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-cocoa text-sm text-ivory">Order on WhatsApp</a></div></div>)}
        </div>
        <TransitionLink to="/creations" className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full border border-cocoa/20 text-sm">See all creations <ArrowRight size={15} /></TransitionLink>
      </section>
    )
  }

  return (
    <section id="featured-creations" data-nav-theme="light" className="-mt-px rounded-t-[32px] bg-ivory pb-16">
      <div ref={trackRef} style={{ height: `calc(100svh + ${Math.max(0, featured.length - 1) * 55}svh)` }}>
        <div className="sticky top-0 flex h-[100svh] flex-col rounded-t-[32px] bg-ivory px-4 pb-5 pt-14 sm:px-6">
          <div className="shrink-0">
            <p className="label mb-3">OUR CREATIONS</p>
            <h2 className="font-display text-[clamp(2.25rem,10vw,3.25rem)] leading-[0.95]">A little difficult to resist.</h2>
            <p className="mt-3 text-xs tracking-wide text-warm-brown/55">Scroll through the stack</p>
          </div>
          <div className="relative mt-5 min-h-0 max-h-[70svh] flex-1 overflow-hidden rounded-[24px]">
            {featured.map((product, index) => <MobileStackCard key={product.id} product={product} index={index} count={featured.length} progress={scrollYProgress} active={index === active} reduced={reduced} />)}
          </div>
        </div>
      </div>
      <div className="mt-6 px-4 sm:px-6"><TransitionLink to="/creations" className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-cocoa/20 text-sm">See all creations <ArrowRight size={15} /></TransitionLink></div>
    </section>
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
    return <MobileFeaturedCreations featured={featured} reduced={reduced} />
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
