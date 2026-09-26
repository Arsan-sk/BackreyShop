import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/siteData'

function FAQItem({ faq, index, isOpen, toggle }) {
  return (
    <div className="border-b border-warm-brown/10 last:border-b-0">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-base md:text-lg font-medium text-cocoa group-hover:text-caramel transition-colors duration-300 pr-4">
          {faq.question}
        </span>
        <ChevronDown
          size={18}
          className={`text-warm-brown/40 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
        <p className="text-warm-brown/60 text-sm md:text-base leading-relaxed pb-2">
          {faq.answer}
        </p>
      </div>
    </div>
  )
}

export default function FAQ({ filter = null }) {
  const [openIndex, setOpenIndex] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const enabledFaqs = faqs.filter(f => f.enabled && (filter ? f.category === filter : true))

  if (enabledFaqs.length === 0) return null

  return (
    <section className="section-padding py-section-sm bg-ivory" id="faq">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label mb-3">QUESTIONS</p>
          <h2 className="font-display text-section text-cocoa">
            Things you might<br className="hidden md:block" /> be wondering.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {enabledFaqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
