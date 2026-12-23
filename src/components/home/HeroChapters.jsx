import { useMemo, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { business, heroChapters, getWhatsAppUrl, whatsappMessages } from '../../data/siteData'
import useBreakpoint from '../../lib/useBreakpoint'
import StoryPicture from '../ui/StoryPicture'
import ImageScrim from '../ui/ImageScrim'
import MaskText from '../ui/MaskText'

function ChapterDesktop({ chapter, index, progress, isLanding }) {
  const n = heroChapters.length
  const slice = 1 / n
  const start = isLanding ? 0 : index * slice
  const end = isLanding ? slice : (index + 1) * slice
  const clip = useTransform(progress, [start, start + slice * 0.28], ['circle(0vmax at 50% 100%)', 'circle(85vmax at 50% 100%)'])
  const scale = useTransform(progress, [start, start + slice * 0.28], [1.08, 1])
  const opacity = isLanding
    ? useTransform(progress, [0, 0.06], [1, 0])
    : useTransform(progress, [start + slice * 0.22, start + slice * 0.38, start + slice * 0.78, start + slice * 0.90], [0, 1, 1, 0])
  const y = isLanding
    ? useTransform(progress, [0, 0.06], [0, -24])
    : useTransform(progress, [start + slice * 0.22, start + slice * 0.38, start + slice * 0.78], [24, 0, -24])

  return (
    <motion.div className="absolute inset-0" style={{ zIndex: index + 1, clipPath: isLanding ? 'none' : clip, WebkitClipPath: isLanding ? 'none' : clip }}>
      <motion.div className="absolute inset-0" style={{ scale }}>
        <StoryPicture slot={chapter.slot} alt={chapter.alt} focalDesktop={chapter.focalDesktop} focalMobile={chapter.focalMobile} fetchPriority={isLanding ? 'high' : 'low'} loading={isLanding ? 'eager' : 'eager'} />
      </motion.div>
      <ImageScrim variant={isLanding ? 'top' : 'full'} />
      {!isLanding && (
        <motion.div className="absolute left-16 top-1/2 z-10 max-w-3xl -translate-y-1/2 text-ivory" style={{ opacity, y }}>
          <p className="mb-4 text-xs tracking-[0.25em] text-butter">{chapter.label}</p>
          <MaskText text={chapter.headline} as="h2" className="font-display text-[clamp(3.25rem,6.5vw,7rem)] leading-[0.92] [text-shadow:0_1px_2px_rgba(0,0,0,.35),0_8px_32px_rgba(0,0,0,.35)]" />
          {chapter.supporting && <p className="mt-6 max-w-lg text-base text-ivory/92">{chapter.supporting}</p>}
          {chapter.cta && <Link to="/creations" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ivory px-6 text-sm font-medium text-cocoa">{chapter.cta} <ArrowRight size={16} /></Link>}
        </motion.div>
      )}
    </motion.div>
  )
}

export default function HeroChapters() {
  const trackRef = useRef(null)
  const reduced = useReducedMotion()
  const { isMobile } = useBreakpoint()
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const landingOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0])
  const landingY = useTransform(scrollYProgress, [0, 0.06], [0, -24])
  const ranges = useMemo(() => heroChapters.map((_, i) => ({
    revealStart: i / heroChapters.length,
    revealEnd: (i + 1) / heroChapters.length,
  })), [])

  if (reduced) {
    return (
      <section id="hero" data-nav-theme="dark" className="bg-cocoa">
        {heroChapters.map((chapter, index) => (
          <article key={chapter.id} className="relative h-[100svh] overflow-hidden">
            <StoryPicture slot={chapter.slot} alt={chapter.alt} focalDesktop={chapter.focalDesktop} focalMobile={chapter.focalMobile} fetchPriority={index === 0 ? 'high' : 'auto'} loading={index < 2 ? 'eager' : 'lazy'} />
            <ImageScrim variant={index === 0 ? 'top' : 'bottom'} />
            <div className="absolute bottom-6 left-4 right-4 z-10 rounded-[24px] border border-ivory/12 bg-cocoa/55 p-5 text-ivory backdrop-blur-[14px] md:bottom-auto md:left-16 md:right-auto md:top-1/2 md:max-w-3xl md:-translate-y-1/2 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
              {index === 0 ? <h1 className="font-display text-[clamp(2.25rem,9.5vw,4.5rem)] leading-[0.95]">Cakes made to be <em className="text-butter">remembered.</em></h1> : <h2 className="font-display text-[clamp(1.9rem,8.6vw,2.75rem)] leading-[0.95]">{chapter.headline}</h2>}
              {chapter.supporting && <p className="mt-3 text-base text-ivory/92">{chapter.supporting}</p>}
            </div>
          </article>
        ))}
      </section>
    )
  }

  return (
    <section ref={trackRef} id="hero" data-nav-theme="dark" className="relative h-[420svh] md:h-[560vh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-cocoa">
        {heroChapters.map((chapter, index) => (
          isMobile
            ? <MobileChapter key={chapter.id} chapter={chapter} index={index} progress={scrollYProgress} />
            : <ChapterDesktop key={chapter.id} chapter={chapter} index={index} progress={scrollYProgress} isLanding={index === 0} />
        ))}

        {!isMobile && (
          <motion.div className="absolute left-16 top-1/2 z-30 max-w-5xl -translate-y-1/2 text-ivory" style={{ opacity: landingOpacity, y: landingY }}>
            <p className="mb-4 text-xs tracking-[0.25em] text-butter">HANDCRAFTED WITH LOVE</p>
            <h1 className="font-display max-w-5xl text-[clamp(3.5rem,8.5vw,9rem)] leading-[0.92] [text-shadow:0_1px_2px_rgba(0,0,0,.35),0_8px_32px_rgba(0,0,0,.35)]">Cakes made to be<br /><em className="text-butter">remembered.</em></h1>
            <p className="mt-5 max-w-md text-base text-ivory/92">Handcrafted cakes and desserts from a home kitchen.</p>
            <div className="mt-8 flex gap-3">
              <Link to="/creations" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ivory px-6 text-sm font-medium text-cocoa">Explore creations <ArrowRight size={15} /></Link>
              <a href={getWhatsAppUrl(whatsappMessages.general)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/50 px-6 text-sm text-ivory"><MessageCircle size={15} /> WhatsApp</a>
            </div>
          </motion.div>
        )}

        {isMobile ? (
          <div className="absolute left-3 right-3 top-[calc(env(safe-area-inset-top)+8px)] z-50 flex gap-[3px]">
            {heroChapters.slice(1).map((chapter, i) => <span key={chapter.id} className="h-1 flex-1 rounded-full bg-ivory/35"><span className="block h-full rounded-full bg-butter" /></span>)}
          </div>
        ) : (
          <div className="absolute right-6 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-4">
            {heroChapters.slice(1).map((chapter, i) => <button key={chapter.id} onClick={() => window.scrollTo({ top: trackRef.current.offsetTop + trackRef.current.offsetHeight * ranges[i + 1].revealStart, behavior: 'smooth' })} className="text-[10px] tracking-[0.18em] text-ivory/70">0{i + 1}</button>)}
          </div>
        )}
      </div>
    </section>
  )
}

function MobileChapter({ chapter, index, progress }) {
  const n = heroChapters.length
  const slice = 1 / n
  const start = index * slice
  const end = (index + 1) * slice
  const clip = useTransform(progress, [start, start + slice * 0.30], ['inset(100% 0 0 0 round 28px 28px 0 0)', 'inset(0 0 0 0 round 0px)'])
  const scale = useTransform(progress, [start, start + slice * 0.30], [1.06, 1])
  const opacity = index === 0
    ? useTransform(progress, [0, 0.06], [1, 0])
    : useTransform(progress, [start + slice * 0.18, start + slice * 0.30, end - slice * 0.10, end], [0, 1, 1, 0])
  const y = useTransform(progress, [start + slice * 0.18, start + slice * 0.30], [24, 0])

  return (
    <motion.div className="absolute inset-0" style={{ zIndex: index + 1, clipPath: index === 0 ? 'none' : clip, WebkitClipPath: index === 0 ? 'none' : clip }}>
      <motion.div className="absolute inset-0" style={{ scale }}>
        <StoryPicture slot={chapter.slot} alt={chapter.alt} focalDesktop={chapter.focalDesktop} focalMobile={chapter.focalMobile} fetchPriority={index === 0 ? 'high' : 'eager'} loading={index < 3 ? 'eager' : 'lazy'} />
      </motion.div>
      <ImageScrim variant={index === 0 ? 'top' : 'bottom'} />
      {index === 0 ? (
        <motion.div className="absolute bottom-[calc(16px+env(safe-area-inset-bottom))] left-4 right-4 z-10 rounded-[24px] border border-ivory/12 bg-cocoa/55 p-5 text-ivory backdrop-blur-[14px]" style={{ opacity }}>
          <h1 className="font-display text-[clamp(2rem,9.5vw,2.75rem)] leading-[0.95]">Cakes made to be <em className="text-butter">remembered.</em></h1>
          <p className="mt-3 text-base text-ivory/92">Handcrafted cakes and desserts from a home kitchen.</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Link to="/creations" className="flex min-h-12 items-center justify-center rounded-full bg-ivory px-3 text-xs font-medium text-cocoa">Explore</Link>
            <a href={getWhatsAppUrl(whatsappMessages.general)} className="flex min-h-12 items-center justify-center rounded-full border border-ivory/50 px-3 text-xs text-ivory">WhatsApp</a>
          </div>
        </motion.div>
      ) : (
        <motion.div className="absolute bottom-[calc(16px+env(safe-area-inset-bottom))] left-4 right-4 z-10 rounded-[24px] border border-ivory/12 bg-cocoa/55 p-5 text-ivory backdrop-blur-[14px]" style={{ opacity, y }}>
          <p className="mb-2 text-[11px] tracking-[0.2em] text-butter">{chapter.label}</p>
          <h2 className="font-display text-[clamp(1.9rem,8.6vw,2.5rem)] leading-[0.95]">{chapter.headline}</h2>
          {chapter.supporting && <p className="mt-3 text-base text-ivory/92">{chapter.supporting}</p>}
          {chapter.cta && <Link to="/creations" className="mt-5 flex min-h-12 w-full items-center justify-center rounded-full bg-ivory px-5 text-sm font-medium text-cocoa">{chapter.cta} <ArrowRight className="ml-2" size={15} /></Link>}
        </motion.div>
      )}
    </motion.div>
  )
}
