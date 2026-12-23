import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { faqs } from '../data/siteData'

function FAQItem({ faq, index, isOpen, toggle }) {
  return (
    <div className="border-b border-warm-brown/10 last:border-b-0">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
      >
        <span className="flex items-baseline gap-4 text-base md:text-lg font-medium text-cocoa group-hover:text-caramel transition-colors duration-300 pr-4">
          <span className="text-xs text-caramel">0{index + 1}</span>
          {faq.question}
        </span>
        <span className="relative h-4 w-4 flex-shrink-0">
          <span className="absolute left-0 top-[7px] h-px w-4 bg-warm-brown" />
          <span className={`absolute left-[7px] top-0 h-4 w-px bg-warm-brown transition-transform duration-300 ${isOpen ? 'scale-y-0' : ''}`} />
        </span>
      </button>
      <div id={`faq-answer-${index}`} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
        <p className={`text-warm-brown/60 text-sm md:text-base leading-relaxed pb-5 transition-opacity duration-300 ${isOpen ? 'opacity-100 delay-100' : 'opacity-0'}`}>
          {faq.answer}
        </p>
        </div>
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
