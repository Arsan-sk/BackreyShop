import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { business, heroChapters, getWhatsAppUrl, whatsappMessages } from '../../data/siteData'
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../../lib/motion'

function ChapterLayer({ chapter, index, progress }) {
  const revealStart = [0, 0.10, 0.40, 0.68, 0.89][index]
  const revealEnd = [0.10, 0.24, 0.54, 0.80, 0.97][index]
  const clip = useTransform(progress, [revealStart, revealEnd], ['circle(0vmax at 50% 100%)', 'circle(80vmax at 50% 100%)'])
  const scale = useTransform(progress, [revealStart, revealEnd], [1.18, 1])
  return (
    <motion.div className="absolute inset-0" style={{ zIndex: index, clipPath: index === 0 ? 'none' : clip, WebkitClipPath: index === 0 ? 'none' : clip }}>
      <motion.img src={`${chapter.still}.jpg`} alt={chapter.alt} className="absolute inset-0 h-full w-full object-cover"
        style={{ scale, objectPosition: `${chapter.mobileFocal.x}% ${chapter.mobileFocal.y}%` }} />
      <div className={`absolute inset-0 ${chapter.scrim === 'top' ? 'bg-[linear-gradient(180deg,rgba(42,33,28,.58),transparent_38%)]' : 'bg-[linear-gradient(0deg,rgba(42,33,28,.78),transparent_58%)]'}`} />
    </motion.div>
  )
}

function ChapterText({ chapter, index, progress }) {
  const revealEnd = [0.24, 0.54, 0.80, 0.97][index]
  const opacity = useTransform(progress, [revealEnd - 0.06, revealEnd - 0.02, revealEnd + 0.08, revealEnd + 0.12], [0, 1, 1, 0])
  const y = useTransform(progress, [revealEnd - 0.06, revealEnd - 0.02], [30, 0])
  return (
    <motion.div className="absolute bottom-24 left-0 z-30 section-padding text-ivory md:bottom-28" style={{ opacity, y }}>
      <p className="label mb-3 text-butter">{chapter.label}</p>
      <h2 className="font-display max-w-2xl text-[clamp(2.75rem,7vw,6rem)] leading-[0.95]">{chapter.headline}</h2>
      {chapter.supporting && <p className="mt-5 max-w-md text-ivory/80">{chapter.supporting}</p>}
      {chapter.cta && <Link to="/creations" className="mt-7 inline-flex rounded-full bg-ivory px-6 py-3 text-sm font-medium text-cocoa">{chapter.cta} <ArrowRight className="ml-2" size={16} /></Link>}
    </motion.div>
  )
}

export default function HeroChapters() {
  const trackRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const landingOpacity = useTransform(scrollYProgress, [0, 0.05, 0.12], [1, 1, 0])
  const landingY = useTransform(scrollYProgress, [0, 0.12], [0, -40])

  if (reduceMotion) {
    return (
      <section id="hero" className="bg-cocoa">
        {heroChapters.map((chapter, index) => (
          <article key={chapter.id} className="relative h-[100svh] overflow-hidden">
            <img src={`${chapter.still}.jpg`} alt={chapter.alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: `${chapter.mobileFocal.x}% ${chapter.mobileFocal.y}%` }} />
            <div className="absolute inset-0 bg-cocoa/45" />
            <div className="absolute inset-x-0 bottom-28 section-padding text-ivory">
              {index === 0 ? (
                <h1 className="font-display text-[clamp(3rem,13vw,4.5rem)] leading-[0.95]">Cakes made to be <em className="block text-butter">remembered.</em></h1>
              ) : (
                <h2 className="font-display text-[clamp(2.75rem,13vw,4.5rem)] leading-[0.95]">{chapter.headline}</h2>
              )}
              {chapter.supporting && <p className="mt-4 max-w-md text-ivory/85">{chapter.supporting}</p>}
            </div>
          </article>
        ))}
      </section>
    )
  }

  return (
    <section ref={trackRef} id="hero" data-nav-theme="dark" className="relative h-[440svh] md:h-[560vh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-cocoa">
        {heroChapters.map((chapter, index) => (
          <ChapterLayer key={chapter.id} chapter={chapter} index={index} progress={scrollYProgress} />
        ))}

        <motion.div className="absolute inset-x-0 top-24 z-20 section-padding md:top-32" style={{ opacity: landingOpacity, y: landingY }}>
          <div className="max-w-5xl">
            <p className="mb-4 label text-butter">HANDCRAFTED WITH LOVE</p>
            <h1 className="font-display max-w-4xl text-[clamp(3rem,13vw,9rem)] leading-[0.92] text-ivory">
              Cakes made to be<br /><em className="text-butter">remembered.</em>
            </h1>
            <p className="mt-5 max-w-md text-sm text-ivory/80 md:text-base">{business.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/creations" className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-3 text-sm font-medium text-cocoa">Explore creations <ArrowRight size={15} /></Link>
              <a href={getWhatsAppUrl(whatsappMessages.general)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ivory/50 px-5 py-3 text-sm text-ivory"><MessageCircle size={15} /> WhatsApp</a>
            </div>
          </div>
        </motion.div>

        {heroChapters.slice(1).map((chapter, i) => (
          <ChapterText key={chapter.id} chapter={chapter} index={i} progress={scrollYProgress} />
        ))}

        <div className="absolute right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex">
          {heroChapters.slice(1).map((chapter, i) => (
            <button key={chapter.id} onClick={() => window.scrollTo({ top: trackRef.current.offsetTop + trackRef.current.offsetHeight * [0.24, 0.54, 0.80, 0.97][i], behavior: 'smooth' })} className="flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-ivory/70">
              <span className="h-px w-6 bg-caramel" /> 0{i + 1}
            </button>
          ))}
        </div>

        <div className="absolute bottom-8 left-5 z-40 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-ivory/70 md:left-16">
          <span className="h-14 w-px origin-top scale-y-50 bg-ivory/70" /> Watch it being made
        </div>
      </div>
    </section>
  )
}
