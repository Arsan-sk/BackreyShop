import { createContext, useContext, useEffect, useRef } from 'react'
import Lenis from 'lenis'

const SmoothScrollContext = createContext(null)

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true, syncTouch: false })
    lenisRef.current = lenis
    return () => lenis.destroy()
  }, [])

  const stop = () => lenisRef.current?.stop()
  const start = () => lenisRef.current?.start()
  const scrollTo = (target, options = {}) => lenisRef.current?.scrollTo(target, options) ?? window.scrollTo(0, typeof target === 'number' ? target : 0)

  return <SmoothScrollContext.Provider value={{ lenis: lenisRef.current, stop, start, scrollTo }}>{children}</SmoothScrollContext.Provider>
}
