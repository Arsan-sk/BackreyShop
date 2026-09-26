import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { reviews } from '../data/siteData'

export default function ReviewSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [current, setCurrent] = useState(0)
  const enabledReviews = reviews.filter(r => r.enabled)

  if (enabledReviews.length === 0) return null

  const next = () => setCurrent((c) => (c + 1) % enabledReviews.length)
  const prev = () => setCurrent((c) => (c - 1 + enabledReviews.length) % enabledReviews.length)

  return (
    <section className="section-padding py-section bg-cream/40" id="reviews">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label mb-3">WHAT PEOPLE SAY</p>
          <h2 className="font-display text-section text-cocoa">
            Made with love,<br className="hidden md:block" /> remembered with joy.
          </h2>
        </motion.div>

        {/* Review Carousel */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="text-center min-h-[240px] flex flex-col items-center justify-center">
            <Quote className="text-caramel/20 mb-6" size={48} />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <blockquote className="font-display text-xl md:text-2xl lg:text-3xl text-cocoa leading-snug max-w-2xl italic">
                  "{enabledReviews[current].quote}"
                </blockquote>

                <div className="mt-8">
                  {/* Stars */}
                  <div className="flex items-center justify-center gap-1 mb-3">
                    {Array.from({ length: enabledReviews[current].rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-caramel text-caramel" />
                    ))}
                  </div>
                  <p className="text-sm font-medium text-cocoa">{enabledReviews[current].customerName}</p>
                  <p className="text-xs text-warm-brown/50 mt-0.5">{enabledReviews[current].occasion}</p>
                  <p className="text-[10px] text-warm-brown/30 mt-1 uppercase tracking-wider">{enabledReviews[current].source}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          {enabledReviews.length > 1 && (
            <div className="flex items-center justify-center gap-6 mt-10">
              <button
                onClick={prev}
                className="p-2 rounded-full border border-warm-brown/15 text-warm-brown/40 hover:text-cocoa hover:border-cocoa transition-all duration-300"
                aria-label="Previous review"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {enabledReviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-caramel w-6' : 'bg-warm-brown/15'}`}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-2 rounded-full border border-warm-brown/15 text-warm-brown/40 hover:text-cocoa hover:border-cocoa transition-all duration-300"
                aria-label="Next review"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
