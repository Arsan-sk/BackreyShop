import { Link } from 'react-router-dom'
import { Instagram, MessageCircle, Phone, MapPin, ArrowUpRight, Heart } from 'lucide-react'
import { business, orderChannels, getWhatsAppUrl, whatsappMessages } from '../data/siteData'

export default function Footer() {
  const enabledChannels = orderChannels.filter(c => c.enabled)

  return (
    <footer className="bg-cocoa text-ivory/80">
      <div className="section-padding py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Top row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-12 border-b border-ivory/10">
            {/* Brand */}
            <div className="md:col-span-5">
              <h2 className="font-display text-2xl md:text-3xl text-ivory mb-3">{business.name}</h2>
              <p className="text-sm leading-relaxed max-w-sm text-ivory/60">{business.tagline} — {business.description}</p>
              <div className="flex items-center gap-2 mt-5 text-ivory/50 text-sm">
                <MapPin size={14} />
                <span>{business.location}</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-caramel mb-5">Explore</h3>
              <div className="flex flex-col gap-3">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/creations', label: 'Creations' },
                  { to: '/classes', label: 'Classes' },
                  { to: '/about', label: 'About' },
                  { to: '/contact', label: 'Order / Contact' },
                ].map(link => (
                  <Link key={link.to} to={link.to} className="text-sm text-ivory/60 hover:text-ivory transition-colors duration-300">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact & Ordering */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-caramel mb-5">Get in Touch</h3>
              <div className="flex flex-col gap-3">
                <a
                  href={getWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory transition-colors duration-300"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory transition-colors duration-300"
                >
                  <Instagram size={14} />
                  Instagram
                </a>
                <a
                  href={`tel:${business.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory transition-colors duration-300"
                >
                  <Phone size={14} />
                  {business.phone}
                </a>
              </div>

              {/* Order Platforms */}
              {enabledChannels.filter(c => ['zomato', 'swiggy'].includes(c.type)).length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-caramel mb-3">Order Online</h3>
                  <div className="flex gap-3">
                    {enabledChannels.filter(c => ['zomato', 'swiggy'].includes(c.type)).map(ch => (
                      <a
                        key={ch.id}
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-ivory/60 hover:text-ivory transition-colors"
                      >
                        {ch.name}
                        <ArrowUpRight size={12} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-ivory/30">© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
            <p className="inline-flex items-center gap-2 text-xs text-ivory/30">Handcrafted with <Heart size={14} className="text-caramel" fill="currentColor" /></p>
          </div>
        </div>
      </div>
    </footer>
  )
}
