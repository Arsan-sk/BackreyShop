import { useEffect, useRef, useState } from 'react'
import { Heart, Instagram, MessageCircle, Phone, MapPin } from 'lucide-react'
import { business, getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import TransitionLink from './TransitionLink'
import useBreakpoint from '../lib/useBreakpoint'

export default function Footer() {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  const { isMobile, reduceMotion } = useBreakpoint()
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <footer ref={ref} className={`relative z-0 bg-cocoa pb-[calc(88px+env(safe-area-inset-bottom))] text-ivory md:pb-12 ${!isMobile && !reduceMotion ? 'sticky bottom-0' : ''}`}>
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-16 md:py-20">
        <div className="grid gap-10 border-b border-ivory/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5"><h2 className="font-display text-3xl">{business.name}</h2><p className="mt-3 max-w-sm text-sm text-ivory/60">{business.description}</p><p className="mt-5 flex items-center gap-2 text-sm text-ivory/50"><MapPin size={14} />{business.location}</p></div>
          <div className="md:col-span-3"><p className="mb-5 text-xs tracking-[0.2em] text-caramel">EXPLORE</p><div className="flex flex-col gap-3 text-sm text-ivory/60">{[['Home','/'],['Creations','/creations'],['Classes','/classes'],['About','/about']].map(([label,to]) => <TransitionLink key={to} to={to}>{label}</TransitionLink>)}</div></div>
          <div className="md:col-span-4"><p className="mb-5 text-xs tracking-[0.2em] text-caramel">GET IN TOUCH</p><div className="flex flex-col gap-3 text-sm text-ivory/60"><a href={getWhatsAppUrl(whatsappMessages.general)} className="flex min-h-11 items-center gap-2"><MessageCircle size={14}/>WhatsApp</a><a href={business.instagram} className="flex min-h-11 items-center gap-2"><Instagram size={14}/>Instagram</a><a href={`tel:${business.phone.replace(/\s/g,'')}`} className="flex min-h-11 items-center gap-2"><Phone size={14}/>{business.phone}</a></div></div>
        </div>
        <div className="mt-8 flex items-center justify-between text-xs text-ivory/30"><span>© {new Date().getFullYear()} {business.name}</span><span className="flex items-center gap-2">Handcrafted with <Heart size={14} className="text-caramel" fill="currentColor" /></span></div>
        <div aria-hidden="true" className="mt-10 overflow-hidden whitespace-nowrap text-center font-display text-[clamp(4.5rem,21vw,20rem)] font-light leading-[0.72] text-ivory">
          {['S','1','9',' ','C','a','k','e','s'].map((letter, index) => <span key={index} className={`inline-block transition-all duration-400 ${active && isMobile ? 'scale-105 text-butter' : ''}`} style={{ transitionDelay: active && isMobile ? `${index * 0.1}s` : '0s' }}>{letter}</span>)}
        </div>
      </div>
    </footer>
  )
}
