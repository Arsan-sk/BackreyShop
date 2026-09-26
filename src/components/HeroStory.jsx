import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { storyStates, business } from '../data/siteData'

export default function HeroStory() {
  const containerRef = useRef(null)

  // Track scroll progress across the entire storytelling scroll distance
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Subtle background video zoom during scroll
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  // Phase 0: Hero Text (fades out immediately as user scrolls)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -35])
  const heroPointerEvents = useTransform(scrollYProgress, (p) => (p > 0.12 ? 'none' : 'auto'))

  // Phase 1: Story State 1 (0.12 -> 0.35)
  const state1Opacity = useTransform(scrollYProgress, [0.12, 0.18, 0.29, 0.35], [0, 1, 1, 0])
  const state1Y = useTransform(scrollYProgress, [0.12, 0.18, 0.29, 0.35], [30, 0, 0, -30])

  // Phase 2: Story State 2 (0.34 -> 0.57)
  const state2Opacity = useTransform(scrollYProgress, [0.34, 0.40, 0.51, 0.57], [0, 1, 1, 0])
  const state2Y = useTransform(scrollYProgress, [0.34, 0.40, 0.51, 0.57], [30, 0, 0, -30])

  // Phase 3: Story State 3 (0.56 -> 0.79)
  const state3Opacity = useTransform(scrollYProgress, [0.56, 0.62, 0.73, 0.79], [0, 1, 1, 0])
  const state3Y = useTransform(scrollYProgress, [0.56, 0.62, 0.73, 0.79], [30, 0, 0, -30])

  // Phase 4: Story State 4 + CTA (0.78 -> 1.0)
  const state4Opacity = useTransform(scrollYProgress, [0.78, 0.84, 1.0, 1.0], [0, 1, 1, 1])
  const state4Y = useTransform(scrollYProgress, [0.78, 0.84, 1.0, 1.0], [30, 0, 0, 0])
  const state4PointerEvents = useTransform(scrollYProgress, (p) => (p > 0.78 ? 'auto' : 'none'))

  return (
    <section ref={containerRef} className="relative h-[380vh] w-full" id="hero">
      {/* Sticky Fullscreen Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Single Continuous Background Video */}
        <motion.div className="absolute inset-0" style={{ scale: videoScale }}>
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={business.heroVideo}
            poster={business.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        </motion.div>

        {/* Warm Cinematic Dark Overlay */}
        <div className="absolute inset-0 bg-cocoa/65 video-overlay" />

        {/* ── PHASE 0: Initial Hero ── */}
        <motion.div
          className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-20 md:pb-28 section-padding text-center"
          style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointerEvents }}
        >
          <p className="text-xs tracking-[0.25em] uppercase text-butter/80 mb-4 font-body">
            {business.tagline}
          </p>

          <h1 className="font-display text-hero text-white max-w-3xl">
            Cakes made to be
            <br />
            <span className="italic text-butter">remembered.</span>
          </h1>

          <p className="text-ivory/60 text-sm md:text-base mt-5 max-w-md font-body">
            Handcrafted cakes & desserts from a home kitchen
            <span className="hidden md:inline"> — where every layer is made with intention</span>.
          </p>

          {/* Scroll Indicator */}
          <div className="mt-10 scroll-indicator text-ivory/40" aria-hidden="true">
            <ChevronDown size={24} />
          </div>
        </motion.div>

        {/* ── PHASE 1: Story State 1 ── */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center px-6 pointer-events-none"
          style={{ opacity: state1Opacity, y: state1Y }}
        >
          <div className="text-center max-w-2xl">
            <p className="text-xs tracking-[0.25em] uppercase text-butter/80 mb-4 font-body">
              {storyStates[0]?.label}
            </p>
            <h2 className="font-display text-section text-white leading-tight">
              {storyStates[0]?.headline}
            </h2>
            {storyStates[0]?.supporting && (
              <p className="text-ivory/60 text-base md:text-lg mt-5 font-body max-w-md mx-auto">
                {storyStates[0]?.supporting}
              </p>
            )}
          </div>
        </motion.div>

        {/* ── PHASE 2: Story State 2 ── */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center px-6 pointer-events-none"
          style={{ opacity: state2Opacity, y: state2Y }}
        >
          <div className="text-center max-w-2xl">
            <p className="text-xs tracking-[0.25em] uppercase text-butter/80 mb-4 font-body">
              {storyStates[1]?.label}
            </p>
            <h2 className="font-display text-section text-white leading-tight">
              {storyStates[1]?.headline}
            </h2>
            {storyStates[1]?.supporting && (
              <p className="text-ivory/60 text-base md:text-lg mt-5 font-body max-w-md mx-auto">
                {storyStates[1]?.supporting}
              </p>
            )}
          </div>
        </motion.div>

        {/* ── PHASE 3: Story State 3 ── */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center px-6 pointer-events-none"
          style={{ opacity: state3Opacity, y: state3Y }}
        >
          <div className="text-center max-w-2xl">
            <p className="text-xs tracking-[0.25em] uppercase text-butter/80 mb-4 font-body">
              {storyStates[2]?.label}
            </p>
            <h2 className="font-display text-section text-white leading-tight">
              {storyStates[2]?.headline}
            </h2>
            {storyStates[2]?.supporting && (
              <p className="text-ivory/60 text-base md:text-lg mt-5 font-body max-w-md mx-auto">
                {storyStates[2]?.supporting}
              </p>
            )}
          </div>
        </motion.div>

        {/* ── PHASE 4: Story State 4 + CTA ── */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center px-6"
          style={{ opacity: state4Opacity, y: state4Y, pointerEvents: state4PointerEvents }}
        >
          <div className="text-center max-w-2xl">
            <p className="text-xs tracking-[0.25em] uppercase text-butter/80 mb-4 font-body">
              {storyStates[3]?.label}
            </p>
            <h2 className="font-display text-section text-white leading-tight">
              {storyStates[3]?.headline}
            </h2>
            {storyStates[3]?.supporting && (
              <p className="text-ivory/60 text-base md:text-lg mt-5 font-body max-w-md mx-auto">
                {storyStates[3]?.supporting}
              </p>
            )}
            {storyStates[3]?.cta && (
              <Link
                to="/creations"
                className="btn-primary mt-8 inline-flex items-center gap-2 shadow-lg shadow-cocoa/30"
              >
                {storyStates[3]?.cta}
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
