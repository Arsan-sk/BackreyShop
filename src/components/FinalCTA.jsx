import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getWhatsAppUrl, whatsappMessages } from '../data/siteData'

export default function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-section overflow-hidden" id="final-cta" data-final-cta>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-ivory to-butter/20" />

      <motion.div
        ref={ref}
        className="relative z-10 section-padding max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="label mb-4">LET'S CREATE SOMETHING</p>
        <h2 className="font-display text-section text-cocoa mb-6">
          So... what are we<br /> celebrating?
        </h2>
        <p className="text-warm-brown/60 text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed">
          Tell us what you're imagining, and let's make it something worth remembering.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getWhatsAppUrl(whatsappMessages.custom)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <MessageCircle size={18} />
            Order on WhatsApp
          </a>
          <Link to="/creations" className="btn-secondary">
            Explore creations
            <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
