import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { classes as classesData, getWhatsAppUrl, whatsappMessages } from '../data/siteData'

export default function ClassPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const enabledClasses = classesData.filter(c => c.enabled)

  if (enabledClasses.length === 0) return null

  return (
    <section className="section-padding py-section bg-cocoa text-ivory" id="classes-preview">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-butter/60 mb-4">LEARN WITH US</p>
            <h2 className="font-display text-section text-ivory mb-6">
              Want to make it<br /> yourself?
            </h2>
            <p className="text-ivory/50 text-base md:text-lg leading-relaxed max-w-md mb-8">
              Learn the techniques behind the cakes, from baking the layers to finishing the details. Hands-on classes for every skill level.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link to="/classes" className="btn-primary !bg-ivory !text-cocoa hover:!bg-butter inline-flex items-center gap-2">
                Explore classes
                <ArrowRight size={16} />
              </Link>
              <a
                href={getWhatsAppUrl(whatsappMessages.classes)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex items-center gap-2"
              >
                <MessageCircle size={16} />
                Ask on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Class Cards (preview) */}
          <motion.div
            className="grid gap-4"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {enabledClasses.slice(0, 3).map((cls, i) => (
              <motion.div
                key={cls.id}
                className="p-5 rounded-xl bg-ivory/5 border border-ivory/10 hover:bg-ivory/10 transition-colors duration-300"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg text-ivory mb-1">{cls.title}</h3>
                    <p className="text-ivory/40 text-sm leading-relaxed line-clamp-2">{cls.description}</p>
                    <div className="flex gap-3 mt-3">
                      <span className="text-[10px] tracking-wider uppercase text-butter/60 px-2 py-0.5 rounded bg-butter/5">{cls.level}</span>
                      <span className="text-[10px] tracking-wider uppercase text-ivory/30">{cls.format}</span>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-ivory/20 flex-shrink-0 mt-1" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
