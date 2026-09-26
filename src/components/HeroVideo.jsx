import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { business } from '../data/siteData'

export default function HeroVideo() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.08])
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, 60])

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden" id="hero">
      {/* Video Background */}
      <motion.div className="absolute inset-0" style={{ scale }}>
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

      {/* Gradient Overlay */}
      <div className="absolute inset-0 video-overlay" />

      {/* Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-end pb-20 md:pb-28 section-padding text-center"
        style={{ opacity, y: textY }}
      >
        <motion.p
          className="text-xs tracking-[0.25em] uppercase text-butter/80 mb-4 font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {business.tagline}
        </motion.p>

        <motion.h1
          className="font-display text-hero text-white max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Cakes made to be
          <br />
          <span className="italic text-butter">remembered.</span>
        </motion.h1>

        <motion.p
          className="text-ivory/60 text-sm md:text-base mt-5 max-w-md font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          Handcrafted cakes & desserts from a home kitchen
          <span className="hidden md:inline"> — where every layer is made with intention</span>.
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          className="mt-10 scroll-indicator text-ivory/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          aria-hidden="true"
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}
