import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import { business, getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import TransitionLink from './TransitionLink'
import { useSmoothScroll } from '../providers/SmoothScroll'
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from '../lib/motion'

const links = [
  ['Home', '/'], ['Creations', '/creations'], ['Classes', '/classes'], ['About', '/about'], ['Order', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const [theme, setTheme] = useState('dark')
  const location = useLocation()
  const smooth = useSmoothScroll()
  const lastY = useRef(0)
  const triggerRef = useRef(null)

  useEffect(() => {
    setOpen(false)
    setVisible(true)
  }, [location.pathname])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const active = entries.find((entry) => entry.isIntersecting)
      if (active) setTheme(active.target.dataset.navTheme || 'light')
    }, { rootMargin: '-15% 0px -75% 0px', threshold: 0 })
    document.querySelectorAll('[data-nav-theme]').forEach((element) => observer.observe(element))
    const onScroll = () => {
      const y = window.scrollY
      setVisible(y < 20 || y < lastY.current || open)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [open, location.pathname])

  useEffect(() => {
    if (!open) return
    smooth?.stop()
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      smooth?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      triggerRef.current?.focus()
    }
  }, [open, smooth])

  const dark = theme === 'dark'

  return (
    <>
      <motion.header className="fixed left-0 right-0 top-0 z-[80]" animate={{ y: visible ? 0 : -110 }} transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}>
        <nav className="mx-auto hidden h-16 max-w-[920px] items-center justify-between rounded-full px-5 text-cocoa shadow-sm transition-colors duration-400 lg:flex lg:mt-4 lg:h-[56px]" style={{ background: dark ? 'rgba(42,33,28,.55)' : 'rgba(247,242,234,.78)', backdropFilter: 'blur(20px) saturate(1.2)', color: dark ? '#F7F2EA' : '#2A211C' }}>
          <TransitionLink to="/" className="font-display text-xl">{business.name}</TransitionLink>
          <div className="flex items-center gap-7">
            {links.slice(1, 4).map(([label, to]) => (
              <TransitionLink key={to} to={to} className="relative text-sm">{label}{location.pathname === to && <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-caramel" />}</TransitionLink>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setOpen(true)} className="min-h-11 px-3 text-sm">Menu</button>
            <a href={getWhatsAppUrl(whatsappMessages.general)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-cocoa px-5 text-sm text-ivory">Enquire</a>
          </div>
        </nav>
        <div className="flex h-[calc(4rem+env(safe-area-inset-top))] items-center justify-between px-4 pt-[env(safe-area-inset-top)] lg:hidden" style={{ background: dark ? 'transparent' : 'rgba(247,242,234,.90)', backdropFilter: dark ? undefined : 'blur(20px)' }}>
          <TransitionLink to="/" className="font-display text-lg" style={{ color: dark ? '#F7F2EA' : '#2A211C' }}>{business.name}</TransitionLink>
          <button ref={triggerRef} onClick={() => setOpen(true)} aria-expanded={open} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-full" style={{ background: dark ? 'rgba(42,33,28,.55)' : 'rgba(247,242,234,.95)', color: dark ? '#F7F2EA' : '#2A211C' }}><Menu size={20} /></button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button aria-label="Close menu" className="fixed inset-0 z-[90] bg-cocoa/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              drag={window.innerWidth < 768 ? 'y' : false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => { if (info.offset.y > 120 || info.velocity.y > 600) setOpen(false) }}
              className="fixed z-[100] bg-cocoa text-ivory md:inset-0 md:m-auto md:h-[92svh] md:w-[92vw] md:rounded-[28px] bottom-0 left-0 right-0 h-[88svh] rounded-t-[28px]"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: window.innerWidth < 768 ? 0.55 : 0.9, ease: window.innerWidth < 768 ? EASE_OUT_EXPO : EASE_IN_OUT_QUART }}
              role="dialog"
              aria-modal="true"
            >
              <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-ivory/30 md:hidden" />
              <button onClick={() => setOpen(false)} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-ivory/15" aria-label="Close menu"><X size={20} /></button>
              <nav className="flex h-full flex-col justify-between px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-16 md:px-[8vw] md:pb-10">
                <div className="flex flex-col">
                  {links.map(([label, to], i) => (
                    <motion.div key={to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.05 }}>
                      <TransitionLink to={to} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-ivory/10 py-3 font-display text-[clamp(2.25rem,9vw,5rem)] leading-none">
                        <span className="text-[10px] text-caramel">0{i + 1}</span>{label}
                      </TransitionLink>
                    </motion.div>
                  ))}
                </div>
                <a href={getWhatsAppUrl(whatsappMessages.general)} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-medium"><MessageCircle size={17} /> Chat on WhatsApp</a>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
