import { useEffect, useState } from 'react'

export default function useBreakpoint() {
  const getState = () => {
    const width = window.innerWidth
    return {
      isMobile: width < 768,
      isTablet: width >= 768 && width < 1024,
      isDesktop: width >= 1024,
      canHover: window.matchMedia('(hover:hover) and (pointer:fine)').matches,
      reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    }
  }
  const [state, setState] = useState(getState)
  useEffect(() => {
    const update = () => setState(getState())
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
    }
  }, [])
  return state
}
