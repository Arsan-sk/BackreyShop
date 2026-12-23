import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Sparkles, Award, BookOpen } from 'lucide-react'
import { bakerStory, business } from '../data/siteData'
import FallbackImage from '../components/ui/FallbackImage'

export default function About() {
  const heroRef = useRef(null)
  const storyRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })
  const isStoryInView = useInView(storyRef, { once: true })

  return (
    <motion.main data-nav-theme="light" className="pt-[calc(5rem+env(safe-area-inset-top))] md:pt-24" initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
      {/* Hero */}
      <section className="section-padding py-12 md:py-20 bg-ivory">
        <motion.div
          ref={heroRef}
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label mb-3">ABOUT</p>
          <h1 className="font-display text-hero text-cocoa mb-4">
            The person behind<br className="hidden md:block" /> every cake.
          </h1>
          <p className="text-warm-brown/60 text-base md:text-lg max-w-xl leading-relaxed">
            Every celebration has a story. And every cake from {business.name} is part of that story — handcrafted with attention, intention, and a whole lot of love.
          </p>
        </motion.div>
      </section>

      {/* Story + baking process image */}
      <section className="section-padding py-section bg-cream/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Baking process image */}
            <motion.div
              ref={storyRef}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isStoryInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-cream shadow-xl shadow-cocoa/5">
                <FallbackImage
                  src={bakerStory.image}
                  alt="Hands icing a cake"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* Story */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isStoryInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="label mb-4">THE STORY</p>
              <h2 className="font-display text-section text-cocoa mb-6">It started in a home kitchen.</h2>

              <div className="space-y-5 text-warm-brown/70 leading-relaxed">
                <p>{bakerStory.shortStory}</p>
                <p>{bakerStory.fullStory}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <section className="section-padding py-section bg-ivory">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="label mb-3">WHAT WE BELIEVE</p>
            <h2 className="font-display text-section text-cocoa">Our approach to baking.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: 'Fresh Ingredients', desc: 'Quality starts with what goes in. We use fresh, premium ingredients in every creation.' },
              { icon: Sparkles, title: 'Handcrafted', desc: 'No factory lines here. Every cake is made by hand with personal attention to detail.' },
              { icon: Award, title: 'Made to Order', desc: 'We bake when you order. Nothing sits on a shelf — it goes from kitchen to you.' },
              { icon: BookOpen, title: 'Sharing Knowledge', desc: 'We teach what we love. Our baking classes share the techniques behind the cakes.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
              >
                <div className="w-12 h-12 rounded-full bg-caramel/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={20} className="text-caramel" />
                </div>
                <h3 className="font-display text-lg text-cocoa mb-2">{item.title}</h3>
                <p className="text-sm text-warm-brown/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding py-section-sm bg-cream/50 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-section text-cocoa mb-4">Like what you see?</h2>
          <p className="text-warm-brown/60 mb-8">Explore our creations or get in touch to order something special.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/creations" className="btn-primary">
              See our creations
              <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </motion.main>
  )
}
