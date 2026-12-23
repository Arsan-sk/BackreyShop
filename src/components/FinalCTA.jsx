import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import useBreakpoint from '../lib/useBreakpoint'
import StoryPicture from './ui/StoryPicture'
import ImageScrim from './ui/ImageScrim'
import TransitionLink from './TransitionLink'

export default function FinalCTA() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { isMobile } = useBreakpoint()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const clip = useTransform(scrollYProgress, [0, 0.6], ['circle(0vmax at 50% 55%)', 'circle(85vmax at 50% 55%)'])

  if (isMobile) {
    return (
      <section data-final-cta data-nav-theme="dark" className="relative min-h-[100svh] overflow-hidden bg-cocoa">
        <div className="absolute inset-0">
          <StoryPicture slot="cta-final" alt="A celebration cake on a table" focalDesktop={{ x: 50, y: 55 }} focalMobile={{ x: 50, y: 55 }} loading="lazy" className="absolute inset-0 block h-full w-full" />
          <ImageScrim variant="full" />
          <CelebrationGlow />
        </div>
        <div className="absolute inset-0 z-10 flex items-center justify-center px-4 py-5">
          <div className="w-full max-w-xl rounded-[24px] border border-ivory/12 bg-cocoa/55 p-5 text-ivory backdrop-blur-[14px] sm:p-7">
            <h2 className="font-display text-[clamp(2.75rem,12vw,4.25rem)] leading-[0.92]">So… what are we <em className="text-butter">celebrating?</em></h2>
            <p className="mt-4 text-base text-ivory/92">Tell us what you are imagining, and let us make it memorable.</p>
            <div className="mt-6 grid gap-2">
              <a href={getWhatsAppUrl(whatsappMessages.custom)} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-ivory text-sm text-cocoa"><MessageCircle size={16} /> Order on WhatsApp</a>
              <TransitionLink to="/creations" className="flex min-h-12 items-center justify-center rounded-full border border-ivory/50 text-sm">Explore creations <ArrowRight className="ml-2" size={15} /></TransitionLink>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} data-final-cta data-nav-theme="dark" className="h-[160vh] bg-cocoa">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: reduced ? 'circle(85vmax at 50% 55%)' : clip, WebkitClipPath: reduced ? 'circle(85vmax at 50% 55%)' : clip }}>
          <motion.div className="absolute inset-0" initial={{ scale: 1.1 }} whileInView={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.16,1,0.3,1] }}><StoryPicture slot="cta-final" alt="A celebration cake on a table" focalDesktop={{ x: 50, y: 55 }} focalMobile={{ x: 50, y: 55 }} loading="lazy" /></motion.div>
          <ImageScrim variant="full" />
        </motion.div>
        <CelebrationGlow />
        <div className="absolute inset-0 z-10 flex items-center justify-center px-16 text-center text-ivory">
          <div className="max-w-5xl">
            <h2 className="font-display text-[clamp(2.75rem,7.5vw,7rem)] leading-[0.92] [text-shadow:0_1px_2px_rgba(0,0,0,.35),0_8px_32px_rgba(0,0,0,.35)]">So… what are we <em className="text-butter">celebrating?</em></h2>
            <p className="mx-auto mt-5 max-w-lg text-base text-ivory/92">Tell us what you are imagining, and let us make it memorable.</p>
            <div className="mt-8 flex justify-center gap-3">
              <a href={getWhatsAppUrl(whatsappMessages.custom)} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-2 rounded-full bg-ivory px-6 text-sm text-cocoa"><MessageCircle size={16} /> Order on WhatsApp</a>
              <TransitionLink to="/creations" className="flex min-h-12 items-center rounded-full border border-ivory/50 px-6 text-sm">Explore creations <ArrowRight className="ml-2" size={15} /></TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CelebrationGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      <span className="absolute left-[12%] top-[18%] h-48 w-48 rounded-full bg-caramel/15 blur-[90px]" />
      <span className="absolute bottom-[12%] right-[14%] h-56 w-56 rounded-full bg-butter/10 blur-[100px]" />
      <span className="absolute left-[22%] top-[28%] h-1 w-1 rounded-full bg-butter shadow-[0_0_14px_5px_rgba(231,201,140,.6)]" />
      <span className="absolute right-[24%] top-[21%] h-1 w-1 rounded-full bg-ivory shadow-[0_0_12px_4px_rgba(247,242,234,.42)]" />
      <span className="absolute bottom-[26%] left-[17%] h-1 w-1 rounded-full bg-butter shadow-[0_0_14px_5px_rgba(231,201,140,.5)]" />
    </div>
  )
}
