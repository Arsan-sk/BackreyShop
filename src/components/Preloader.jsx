import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'
import { business } from '../data/siteData'
import { useSmoothScroll } from '../providers/SmoothScroll'
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../lib/motion'

export default function Preloader() {
  const reduced = useReducedMotion()
  const smooth = useSmoothScroll()
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('backrey-preloader') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!visible) return
    smooth?.stop()
    const root = document.getElementById('root')
    root?.setAttribute('inert', '')
    const started = performance.now()
    const timer = setInterval(() => setProgress((value) => Math.min(value + 8, 100)), 100)
    const finish = window.setTimeout(() => setProgress(100), 1000)
    const exit = window.setTimeout(() => {
      sessionStorage.setItem('backrey-preloader', '1')
      setVisible(false)
      root?.removeAttribute('inert')
      smooth?.start()
    }, 1800)
    return () => {
      clearInterval(timer)
      clearTimeout(finish)
      clearTimeout(exit)
      root?.removeAttribute('inert')
    }
  }, [visible, smooth])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-cocoa text-ivory" exit={{ y: '-100%' }} transition={{ duration: window.innerWidth < 768 ? 0.7 : 1, ease: EASE_IN_OUT_QUART }}>
          <div className="text-center">
            <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: EASE_OUT_EXPO }} className="overflow-hidden">
              <h2 className="font-display text-[clamp(3rem,16vw,7rem)] font-light">{business.name}</h2>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-4 text-[11px] tracking-[0.3em] text-butter">{business.tagline}</motion.p>
          </div>
          <div className="absolute bottom-10 left-5 right-5 md:left-12 md:right-12">
            <div className="mb-3 text-right text-xs tabular-nums text-ivory/70">{progress}%</div>
            <motion.div className="h-px origin-left bg-caramel" animate={{ scaleX: progress / 100 }} transition={{ duration: 0.2 }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
