import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { bakerStory } from '../data/siteData'

export default function BakerStory() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section-padding py-section bg-ivory" id="baker-story">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            ref={ref}
            className="order-2 md:order-1"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-cream shadow-xl shadow-cocoa/5">
              <img
                src={bakerStory.image}
                alt="Artisan baker craft in kitchen"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            className="order-1 md:order-2"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="label mb-4">THE BAKER</p>
            <h2 className="font-display text-section text-cocoa mb-6">
              It started in a<br /> home kitchen.
            </h2>
            <p className="text-body-lg text-warm-brown/70 mb-6 leading-relaxed">
              {bakerStory.shortStory}
            </p>
            <p className="text-base text-warm-brown/50 mb-8 leading-relaxed">
              {bakerStory.fullStory}
            </p>

            {/* Values */}
            <div className="flex flex-wrap gap-3 mb-10">
              {bakerStory.values.map((value, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full text-xs font-medium bg-cream text-warm-brown border border-warm-brown/10"
                >
                  {value}
                </span>
              ))}
            </div>

            <Link to="/about" className="btn-secondary inline-flex items-center gap-2">
              More about the baker
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
