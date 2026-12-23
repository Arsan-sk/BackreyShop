import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { reviews } from '../data/siteData'
import useBreakpoint from '../lib/useBreakpoint'

export default function ReviewSection() {
  const sectionRef = useRef(null)
  const [current, setCurrent] = useState(0)
  const reduced = useReducedMotion()
  const { isMobile } = useBreakpoint()
  const enabled = reviews.filter((review) => review.enabled)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0vw', `-${Math.max(enabled.length - 1, 0) * 100}vw`])

  if (!enabled.length) return null
  if (isMobile) {
    return (
      <section data-nav-theme="light" className="overflow-hidden bg-cream py-16">
        <div className="px-4"><p className="label mb-3">WHAT PEOPLE SAY</p><h2 className="font-display text-[clamp(2.25rem,10vw,3.25rem)] leading-[0.95]">Made with love, remembered with joy.</h2></div>
        <div role="region" aria-label="Customer reviews" className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-4 [touch-action:pan-y]" onScroll={(event) => setCurrent(Math.round(event.currentTarget.scrollLeft / (event.currentTarget.clientWidth * 0.82)))}>
          {enabled.map((review, index) => (
            <article key={review.id} className="flex w-[82vw] flex-none snap-center flex-col rounded-[24px] bg-ivory p-5">
              <Quote className="mb-4 text-caramel/35" size={28} />
              <blockquote className="font-display text-lg italic leading-snug">“{review.quote}”</blockquote>
              {review.rating && <div className="mt-5 flex gap-1">{Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={14} className="fill-caramel text-caramel" />)}</div>}
              <p className="mt-4 text-sm font-medium">{review.customerName}</p><p className="text-xs text-warm-brown/50">{review.occasion}</p>
              {review.source === 'Sample' && <span className="mt-3 w-fit rounded-full border border-caramel/30 px-2 py-1 text-[9px] uppercase tracking-wider text-caramel">Sample review</span>}
            </article>
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-2">{enabled.map((review, index) => <span key={review.id} className={`h-1 rounded-full ${index === current ? 'w-6 bg-caramel' : 'w-2 bg-warm-brown/20'}`} />)}</div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} data-nav-theme="light" className="h-[400vh] bg-cream">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="flex h-full" style={{ x: reduced ? 0 : x }}>
          {enabled.map((review, index) => (
            <article key={review.id} className="grid h-full w-[100vw] flex-none grid-cols-12 items-center gap-10 px-16">
              <div className="col-span-4 flex h-[60svh] flex-col justify-between rounded-[24px] bg-cocoa p-8 text-ivory">
                <div className="flex items-center justify-between text-[10px] tracking-[.2em] text-butter"><span>SAMPLE NOTE</span><span>0{index + 1}</span></div>
                <div><Quote className="mb-6 text-caramel" size={52} /><p className="font-display text-[clamp(1.75rem,2.7vw,2.75rem)] leading-[1.05]">A little sweetness, remembered.</p></div>
                <p className="text-xs text-ivory/55">{review.occasion}</p>
              </div>
              <div className="col-span-8 px-4">
                <blockquote className="font-display text-[clamp(1.75rem,3vw,3rem)] italic leading-snug">“{review.quote}”</blockquote>
                {review.rating && <div className="mt-7 flex gap-1">{Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={15} className="fill-caramel text-caramel" />)}</div>}
                <p className="mt-4 text-sm font-medium">{review.customerName}</p>
                {review.source === 'Sample' && <span className="mt-3 inline-block rounded-full border border-caramel/30 px-2 py-1 text-[9px] uppercase tracking-wider text-caramel">Sample review</span>}
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
