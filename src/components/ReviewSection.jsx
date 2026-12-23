import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react'
import { reviews } from '../data/siteData'
import useBreakpoint from '../lib/useBreakpoint'

export default function ReviewSection() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const resetTimer = useRef(null)
  const [current, setCurrent] = useState(0)
  const reduced = useReducedMotion()
  const { isMobile } = useBreakpoint()
  const enabled = reviews.filter((review) => review.enabled)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0vw', `-${Math.max(enabled.length - 1, 0) * 100}vw`])

  useEffect(() => {
    if (!isMobile || enabled.length < 2 || reduced) return
    const timer = window.setTimeout(() => {
      const next = (current + 1) % enabled.length
      const track = trackRef.current
      if (!track) return
      const isForwardWrap = current === enabled.length - 1 && next === 0
      track.scrollTo({ left: (isForwardWrap ? enabled.length + 1 : next + 1) * track.clientWidth, behavior: 'smooth' })
      setCurrent(next)
    }, 5500)
    return () => window.clearTimeout(timer)
  }, [current, enabled.length, isMobile, reduced])

  useEffect(() => {
    if (!isMobile || !trackRef.current) return
    trackRef.current.scrollLeft = trackRef.current.clientWidth
    return () => window.clearTimeout(resetTimer.current)
  }, [isMobile])

  const goTo = (index) => {
    const next = (index + enabled.length) % enabled.length
    const track = trackRef.current
    if (!track) return
    const isForwardWrap = current === enabled.length - 1 && next === 0
    const isBackwardWrap = current === 0 && next === enabled.length - 1
    const physical = isForwardWrap ? enabled.length + 1 : isBackwardWrap ? 0 : next + 1
    track.scrollTo({ left: physical * track.clientWidth, behavior: 'smooth' })
    setCurrent(next)
  }

  if (!enabled.length) return null
  if (isMobile) {
    return (
      <section data-nav-theme="light" className="bg-cream py-16">
        <div className="px-5">
          <div className="flex items-center justify-between gap-4">
            <p className="label">WHAT PEOPLE SAY</p>
            <div className="flex shrink-0 gap-2">
              <button type="button" aria-label="Previous review" onClick={() => goTo(current - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-warm-brown/15 text-cocoa active:scale-95"><ArrowLeft size={17} /></button>
              <button type="button" aria-label="Next review" onClick={() => goTo(current + 1)} className="grid h-11 w-11 place-items-center rounded-full bg-cocoa text-ivory active:scale-95"><ArrowRight size={17} /></button>
            </div>
          </div>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,10vw,3.25rem)] leading-[0.95]">Made with love, remembered with joy.</h2>
        </div>
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          className="mt-8 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scrollbar-none [touch-action:pan-y]"
          onScroll={(event) => {
            const track = event.currentTarget
            const physical = Math.round(track.scrollLeft / track.clientWidth)
            const logical = physical === 0 ? enabled.length - 1 : physical >= enabled.length + 1 ? 0 : physical - 1
            setCurrent((value) => value === logical ? value : logical)
            window.clearTimeout(resetTimer.current)
            if (physical === 0 || physical >= enabled.length + 1) {
              resetTimer.current = window.setTimeout(() => {
                track.scrollLeft = (physical === 0 ? enabled.length : 1) * track.clientWidth
              }, 220)
            }
          }}
        >
          {[enabled[enabled.length - 1], ...enabled, enabled[0]].map((review, physicalIndex) => (
            <article key={`${review.id}-${physicalIndex}`} className="w-full flex-none snap-center px-5">
              <div className="flex min-h-[330px] flex-col rounded-[24px] bg-ivory p-6 shadow-[0_14px_40px_rgba(42,33,28,.06)]">
              <Quote className="mb-4 text-caramel/35" size={28} />
              <blockquote className="font-display text-xl italic leading-snug">“{review.quote}”</blockquote>
              {review.rating && <div className="mt-5 flex gap-1">{Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={14} className="fill-caramel text-caramel" />)}</div>}
              <p className="mt-auto pt-5 text-sm font-medium">{review.customerName}</p><p className="text-xs text-warm-brown/50">{review.occasion}</p>
              {review.source === 'Sample' && <span className="mt-3 w-fit rounded-full border border-caramel/30 px-2 py-1 text-[9px] uppercase tracking-wider text-caramel">Sample review</span>}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 text-center text-xs text-warm-brown/55">0{current + 1} / 0{enabled.length}{!reduced && <span className="ml-2">· changes automatically</span>}</div>
        <div className="mt-3 flex justify-center gap-2">{enabled.map((review, index) => <button key={review.id} type="button" aria-label={`Show review ${index + 1}`} aria-current={index === current ? 'true' : undefined} onClick={() => goTo(index)} className={`h-2 rounded-full transition-[width,background-color] duration-200 ${index === current ? 'w-7 bg-caramel' : 'w-2 bg-warm-brown/20'}`} />)}</div>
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
