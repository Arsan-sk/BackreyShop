import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { bakerStory } from '../data/siteData'
import useBreakpoint from '../lib/useBreakpoint'
import useImageFallback from '../lib/useImageFallback'
import TransitionLink from './TransitionLink'

function StoryWord({ word, index, count, progress, reduced }) {
  const opacity = useTransform(progress, [index / count, (index + 0.72) / count, (index + 1) / count], [0.3, 0.72, 1])
  const color = useTransform(progress, [index / count, (index + 1) / count], ['#9d897a', '#2a211c'])
  return <motion.span style={{ opacity: reduced ? 1 : opacity, color: reduced ? '#2a211c' : color }} className="mr-[0.22em] inline-block">{word}</motion.span>
}

export default function BakerStory() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const reduced = useReducedMotion()
  const { isMobile } = useBreakpoint()
  const bakerImage = useImageFallback(bakerStory.image)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const { scrollYProgress: textProgress } = useScroll({ target: textRef, offset: ['start 85%', 'end 55%'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  const words = bakerStory.shortStory.split(' ')

  if (isMobile) {
    return (
      <section ref={sectionRef} data-nav-theme="light" className="bg-ivory px-4 py-20">
        <motion.div initial={{ clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: 'inset(0)' }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }} className="aspect-[4/5] overflow-hidden rounded-[24px]">
          <img src={bakerImage.src} onError={bakerImage.onError} alt="Hands decorating a cake" loading="lazy" className="h-full w-full object-cover" />
        </motion.div>
        <p className="label mt-10">THE BAKER</p>
        <h2 className="mt-3 font-display text-[clamp(2.25rem,10vw,3.25rem)] leading-[0.95]">It started in a home kitchen.</h2>
        <p ref={textRef} className="mt-7 font-display text-[1.5rem] leading-snug">
          {words.map((word, index) => <StoryWord key={index} word={word} index={index} count={words.length} progress={textProgress} reduced={reduced} />)}
        </p>
        <p className="mt-6 text-sm leading-relaxed text-warm-brown/60">{bakerStory.fullStory}</p>
        <div className="mt-8 divide-y divide-warm-brown/10">
          {bakerStory.values.map((value, index) => <div key={value} className="flex items-center gap-4 py-4"><span className="font-display text-[2.5rem] italic text-caramel">0{index + 1}</span><span className="text-sm">{value}</span></div>)}
        </div>
        <TransitionLink to="/about" className="mt-6 flex min-h-12 items-center justify-center rounded-full border border-cocoa text-sm">More about the baker <ArrowRight className="ml-2" size={15} /></TransitionLink>
      </section>
    )
  }

  return (
    <section ref={sectionRef} data-nav-theme="light" className="h-[220vh] bg-ivory">
      <div className="sticky top-0 grid h-[100svh] grid-cols-2 items-center gap-16 px-16">
        <motion.div className="h-[72svh] overflow-hidden rounded-[24px]" initial={{ clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: 'inset(0)' }} viewport={{ once: true }} transition={{ duration: 1.1 }}>
          <motion.img src={bakerImage.src} onError={bakerImage.onError} alt="Hands decorating a cake" loading="lazy" className="h-[112%] w-full object-cover" style={{ y: imageY }} />
        </motion.div>
        <div>
          <p className="label">THE BAKER</p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,5rem)] leading-[0.95]">It started in a home kitchen.</h2>
          <p ref={textRef} className="mt-8 max-w-xl font-display text-[clamp(1.5rem,2.4vw,2.4rem)] leading-snug">
            {words.map((word, index) => <StoryWord key={index} word={word} index={index} count={words.length} progress={textProgress} reduced={reduced} />)}
          </p>
        </div>
      </div>
    </section>
  )
}
