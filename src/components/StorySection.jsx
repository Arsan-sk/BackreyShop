import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { storyStates, business } from '../data/siteData'

function StoryState({ state, index, scrollYProgress }) {
  // Each state occupies 1/storyStates.length of the scroll range
  const total = storyStates.length
  const start = index / total
  const mid = (index + 0.3) / total
  const end = (index + 1) / total

  const opacity = useTransform(scrollYProgress, [start, mid, end - 0.05, end], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [start, mid], [40, 0])

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ opacity, y }}
    >
      <div className="text-center px-6 max-w-2xl">
        <p className="text-xs tracking-[0.25em] uppercase text-butter/80 mb-4 font-body">
          {state.label}
        </p>
        <h2 className="font-display text-section text-white leading-tight">
          {state.headline}
        </h2>
        {state.supporting && (
          <p className="text-ivory/50 text-base md:text-lg mt-5 font-body max-w-md mx-auto">
            {state.supporting}
          </p>
        )}
        {state.cta && (
          <Link
            to="/creations"
            className="btn-primary mt-8 inline-flex items-center gap-2"
          >
            {state.cta}
            <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </motion.div>
  )
}

export default function StorySection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  })

  return (
    <section ref={sectionRef} className="story-section relative" id="story">
      <div className="story-sticky">
        {/* Video Layer (independent, not scroll-linked) */}
        <div className="absolute inset-0">
          <video
            className="w-full h-full object-cover"
            src={business.heroVideo}
            muted
            autoPlay
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-cocoa/70" />
        </div>

        {/* Text States Layer (scroll-driven) */}
        <div className="relative z-10 w-full h-full">
          {storyStates.map((state, i) => (
            <StoryState
              key={i}
              state={state}
              index={i}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
