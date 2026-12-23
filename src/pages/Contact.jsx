import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Instagram, Phone, MapPin, ExternalLink, ArrowUpRight } from 'lucide-react'
import { business, orderChannels, getWhatsAppUrl, whatsappMessages } from '../data/siteData'

const iconMap = {
  MessageCircle, Instagram, Phone, ExternalLink
}

export default function Contact() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true })

  const enabledChannels = orderChannels.filter(c => c.enabled).sort((a, b) => a.priority - b.priority)

  return (
    <motion.main data-nav-theme="light" className="pt-[calc(5rem+env(safe-area-inset-top))] md:pt-24" initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
      {/* Hero */}
      <section className="section-padding py-12 md:py-20 bg-ivory">
        <motion.div
          ref={headerRef}
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label mb-3">GET IN TOUCH</p>
          <h1 className="font-display text-hero text-cocoa mb-4">
            Ready to order<br className="hidden md:block" /> something delicious?
          </h1>
          <p className="text-warm-brown/60 text-base md:text-lg max-w-xl leading-relaxed">
            Choose your preferred way to reach us. We're happy to help with orders, custom cakes, class enquiries, or anything else.
          </p>
        </motion.div>
      </section>

      {/* Contact Options */}
      <section className="section-padding py-section bg-cream/30">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* WhatsApp — Primary */}
            <motion.a
              href={getWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="md:col-span-2 p-8 md:p-10 rounded-2xl bg-cocoa text-ivory card-hover group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white"><MessageCircle size={20} /></span>
                  <h3 className="font-display text-2xl md:text-3xl font-medium mb-2">Chat on WhatsApp</h3>
                  <p className="text-white/70 text-sm md:text-base max-w-md">
                    The quickest way to reach us. Ask about cakes, custom orders, classes, or anything else.
                  </p>
                </div>
                <ArrowUpRight size={24} className="text-white/50 group-hover:text-white transition-colors flex-shrink-0 mt-2" />
              </div>
            </motion.a>

            {/* Instagram */}
            <motion.a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 md:p-8 rounded-2xl bg-white card-hover group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Instagram size={28} className="text-caramel mb-4" />
              <h3 className="font-display text-xl font-medium text-cocoa mb-1">Instagram</h3>
              <p className="text-warm-brown/50 text-sm">Follow us for the latest creations and behind-the-scenes.</p>
              <ArrowUpRight size={16} className="text-warm-brown/20 group-hover:text-caramel transition-colors mt-4" />
            </motion.a>

            {/* Phone */}
            <motion.a
              href={`tel:${business.phone.replace(/\s/g, '')}`}
              className="p-6 md:p-8 rounded-2xl bg-white card-hover group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Phone size={28} className="text-caramel mb-4" />
              <h3 className="font-display text-xl font-medium text-cocoa mb-1">Call Us</h3>
              <p className="text-warm-brown/50 text-sm">{business.phone}</p>
              <p className="text-warm-brown/30 text-xs mt-1">{business.businessHours}</p>
            </motion.a>

            {/* Delivery Platforms */}
            {enabledChannels.filter(c => ['zomato', 'swiggy'].includes(c.type)).map((ch, i) => (
              <motion.a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 md:p-8 rounded-2xl bg-white card-hover group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              >
                <ExternalLink size={28} className="text-caramel mb-4" />
                <h3 className="font-display text-xl font-medium text-cocoa mb-1">{ch.name}</h3>
                <p className="text-warm-brown/50 text-sm">Order through {ch.name}</p>
                <ArrowUpRight size={16} className="text-warm-brown/20 group-hover:text-caramel transition-colors mt-4" />
              </motion.a>
            ))}
          </div>

          {/* Location */}
          <motion.div
            className="mt-8 p-6 md:p-8 rounded-2xl bg-white text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <MapPin size={24} className="text-caramel mx-auto mb-3" />
            <h3 className="font-display text-lg text-cocoa mb-1">{business.location}</h3>
            <p className="text-warm-brown/50 text-sm max-w-md mx-auto">{business.deliveryInfo}</p>
          </motion.div>

          {/* Classes Enquiry */}
          <motion.div
            className="mt-8 p-8 md:p-10 rounded-2xl bg-cocoa text-ivory text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-butter/60 mb-3">BAKING CLASSES</p>
            <h3 className="font-display text-xl md:text-2xl text-ivory mb-3">Interested in learning to bake?</h3>
            <p className="text-ivory/50 text-sm mb-6">Ask us about upcoming batches, fees, and class details.</p>
            <a
              href={getWhatsAppUrl(whatsappMessages.classes)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mx-auto"
            >
              <MessageCircle size={16} />
              Ask about classes
            </a>
          </motion.div>
        </div>
      </section>
    </motion.main>
  )
}
