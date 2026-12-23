import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react'
import { business, getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import TransitionLink from './TransitionLink'

const footerLinks = [
  ['Creations', '/creations'],
  ['Classes', '/classes'],
  ['Our story', '/about'],
  ['Contact', '/contact'],
]

export default function Footer() {
  return (
    <footer className="relative z-10 bg-cocoa pb-[calc(84px+env(safe-area-inset-bottom))] text-ivory md:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 md:px-16 md:py-10">
        <div className="flex flex-col gap-8 border-b border-ivory/12 pb-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] tracking-[.22em] text-butter">HANDMADE IN BHIWANDI</p>
            <TransitionLink to="/" className="mt-2 block font-display text-3xl leading-none">{business.name}</TransitionLink>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-ivory/60">Cakes and little moments, made with care.</p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-ivory/75 sm:flex sm:flex-wrap sm:gap-6">
            {footerLinks.map(([label, to]) => <TransitionLink key={to} to={to} className="transition-colors hover:text-butter">{label}</TransitionLink>)}
          </nav>
          <a href={getWhatsAppUrl(whatsappMessages.general)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-ivory px-5 text-sm font-medium text-cocoa md:self-auto"><MessageCircle size={16} /> Start an order</a>
        </div>
        <div className="flex flex-col gap-4 pt-5 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2"><MapPin size={14} className="shrink-0 text-caramel" />{business.location}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={business.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-2 hover:text-ivory"><Instagram size={14} /> Instagram</a>
            <a href={`tel:${business.phone.replace(/\s/g, '')}`} className="inline-flex min-h-9 items-center gap-2 hover:text-ivory"><Phone size={14} /> {business.phone}</a>
            <span>© {new Date().getFullYear()} {business.name}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
