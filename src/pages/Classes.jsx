import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, MessageCircle, Clock, Users, BookOpen } from 'lucide-react'
import { classes as classesData, getWhatsAppUrl, whatsappMessages, reviews } from '../data/siteData'
import FAQ from '../components/FAQ'
import FallbackImage from '../components/ui/FallbackImage'

function ClassCard({ cls, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="rounded-2xl overflow-hidden bg-white card-hover flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Image */}
      <div className="aspect-video bg-cream overflow-hidden relative">
        {cls.image ? (
          <FallbackImage
            src={cls.image}
            alt={cls.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-cream to-caramel/10 flex items-center justify-center">
            <BookOpen className="text-warm-brown/15" size={48} />
          </div>
        )}
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
        <div>
          {/* Meta */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] tracking-wider uppercase text-caramel bg-caramel/5 px-2.5 py-1 rounded font-medium">{cls.level}</span>
            <span className="text-[10px] tracking-wider uppercase text-warm-brown/40">{cls.format}</span>
          </div>

          <h3 className="font-display text-xl md:text-2xl font-medium text-cocoa mb-3">{cls.title}</h3>
          <p className="text-warm-brown/60 text-sm leading-relaxed mb-5">{cls.description}</p>

          {/* Topics */}
          <div className="mb-6">
            <p className="text-xs font-medium text-warm-brown/40 uppercase tracking-wider mb-3">What you'll learn</p>
            <ul className="grid grid-cols-2 gap-2">
              {cls.topics.map((topic, i) => (
                <li key={i} className="text-sm text-warm-brown/60 flex items-start gap-2">
                  <span className="text-caramel mt-1.5 font-bold">·</span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          {/* Info */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-brown/40 mb-6 pb-6 border-b border-warm-brown/5">
            <span className="flex items-center gap-1.5"><Clock size={12} /> {cls.duration}</span>
            <span className="flex items-center gap-1.5"><Users size={12} /> {cls.schedule}</span>
          </div>

          {/* CTA */}
          <a
            href={getWhatsAppUrl(whatsappMessages.classes)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full justify-center"
          >
            <MessageCircle size={16} />
            Enquire about this class
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Classes() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true })
  const enabledClasses = classesData.filter(c => c.enabled)
  const classReviews = reviews.filter(r => r.enabled && r.occasion === 'Baking Class')

  return (
    <motion.main data-nav-theme="dark" className="pt-[calc(5rem+env(safe-area-inset-top))] md:pt-24" initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
      {/* Hero */}
      <section className="section-padding py-12 md:py-20 bg-cocoa text-ivory">
        <motion.div
          ref={headerRef}
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.25em] uppercase text-butter/60 mb-3">BAKING CLASSES</p>
          <h1 className="font-display text-hero text-ivory mb-4">
            Learn the craft<br className="hidden md:block" /> behind the cakes.
          </h1>
          <p className="text-ivory/50 text-base md:text-lg max-w-xl leading-relaxed">
            Hands-on classes that take you from ingredients to a finished cake. Whether you're a beginner or looking to level up, there's a class for you.
          </p>
        </motion.div>
      </section>

      {/* Why Learn Here */}
      <section className="section-padding py-section-sm bg-ivory">
        <div className="max-w-4xl mx-auto text-center">
          <p className="label mb-3">WHY LEARN WITH US</p>
          <h2 className="font-display text-section text-cocoa mb-10">
            Small batches. Real techniques.<br className="hidden md:block" /> Personal attention.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Hands-on Learning', desc: 'Every student bakes their own cake from scratch. No watching from the sidelines.' },
              { title: 'All Materials Included', desc: 'Ingredients, equipment, and packaging — everything is provided.' },
              { title: 'Take Home Your Work', desc: 'Go home with the cake or desserts you made during the class.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <h3 className="font-display text-lg text-cocoa mb-2">{item.title}</h3>
                <p className="text-sm text-warm-brown/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Class Cards */}
      <section className="section-padding py-section bg-cream/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="label mb-3">AVAILABLE CLASSES</p>
            <h2 className="font-display text-section text-cocoa">Choose your class.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {enabledClasses.map((cls, i) => (
              <ClassCard key={cls.id} cls={cls} index={i} />
            ))}
          </div>

          {enabledClasses.length === 0 && (
            <div className="text-center py-16">
              <p className="font-display text-xl text-warm-brown/40">New classes coming soon. Enquire on WhatsApp!</p>
            </div>
          )}
        </div>
      </section>

      {/* Class Reviews */}
      {classReviews.length > 0 && (
        <section className="section-padding py-section-sm bg-ivory">
          <div className="max-w-3xl mx-auto text-center">
            <p className="label mb-3">STUDENT REVIEWS</p>
            <h2 className="font-display text-section text-cocoa mb-10">What our students say.</h2>
            <div className="space-y-8">
              {classReviews.map((review, i) => (
                <motion.blockquote
                  key={review.id}
                  className="font-display text-xl text-cocoa italic"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                >
                  "{review.quote}"
                  <footer className="text-sm text-warm-brown/50 not-italic mt-3">
                    — {review.customerName}
                  </footer>
                  {review.source === 'Sample' && <span className="mt-3 inline-block rounded-full border border-caramel/30 px-2 py-1 text-[9px] uppercase tracking-wider text-caramel">Sample review</span>}
                </motion.blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ (classes-specific) */}
      <FAQ filter="classes" />

      {/* Final CTA */}
      <section className="section-padding py-section-sm bg-cocoa text-ivory text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-section text-ivory mb-4">Ready to start baking?</h2>
          <p className="text-ivory/50 text-base mb-8">
            Get in touch to know about upcoming batches, fees, and everything you need to get started.
          </p>
          <a
            href={getWhatsAppUrl(whatsappMessages.classes)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mx-auto"
          >
            <MessageCircle size={18} />
            Enquire on WhatsApp
          </a>
        </div>
      </section>
    </motion.main>
  )
}
