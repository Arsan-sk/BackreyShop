import { createContext, useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useSmoothScroll } from './SmoothScroll'
import { EASE_IN_OUT_QUART } from '../lib/motion'

const TransitionContext = createContext(null)
export function useTransition() { return useContext(TransitionContext) }

export default function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const smooth = useSmoothScroll()
  const reduced = useReducedMotion()
  const [running, setRunning] = useState(false)
  const lock = useRef(false)

  const navigateWithTransition = async (to) => {
    if (lock.current || window.location.pathname === to) return
    lock.current = true
    setRunning(true)
    if (reduced) {
      smooth?.scrollTo(0, { immediate: true, force: true })
      navigate(to)
      setTimeout(() => { setRunning(false); lock.current = false }, 220)
      return
    }
    await new Promise((resolve) => setTimeout(resolve, window.innerWidth < 768 ? 450 : 700))
    smooth?.scrollTo(0, { immediate: true, force: true })
    navigate(to)
    await new Promise((resolve) => setTimeout(resolve, window.innerWidth < 768 ? 500 : 800))
    setRunning(false)
    lock.current = false
  }

  return (
    <TransitionContext.Provider value={{ navigateWithTransition, running }}>
      {children}
      <AnimatePresence>
        {running && (
          <motion.div className="pointer-events-auto fixed inset-0 z-[190] flex items-end" initial={{ opacity: 1 }}>
            {!reduced && window.innerWidth >= 768 && <motion.div className="absolute inset-0 bg-caramel" initial={{ y: '100%' }} animate={{ y: ['100%', '0%', '-100%'] }} transition={{ times: [0, 0.5, 1], duration: 1.5, ease: EASE_IN_OUT_QUART }} />}
            <motion.div className="absolute inset-0 bg-cocoa" initial={{ y: '100%' }} animate={{ y: ['100%', '0%', '-100%'] }} transition={{ times: [0, 0.5, 1], duration: window.innerWidth < 768 ? 0.95 : 1.5, ease: EASE_IN_OUT_QUART }} />
            <div className="absolute inset-0 grid place-items-center font-display text-5xl text-ivory">Qashwa Cakes</div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  )
}
