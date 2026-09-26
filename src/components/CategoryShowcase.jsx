import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { categories } from '../data/siteData'

function CategoryCard({ category, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/creations?category=${category.id}`}
        className="group block rounded-2xl overflow-hidden card-hover"
      >
        <div className="aspect-category relative overflow-hidden bg-cream">
          {category.image && (
            <img
              src={category.image}
              alt={category.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
          )}
          {/* Dark gradient overlay at bottom for legible typography */}
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa/85 via-cocoa/25 to-transparent" />
          <div className="absolute inset-0 flex items-end p-5 md:p-6 z-10">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-butter/90 mb-1 font-body">EXPLORE</p>
              <h3 className="font-display text-xl md:text-2xl font-medium text-ivory group-hover:text-butter transition-colors duration-300">
                {category.name}
              </h3>
              <p className="text-xs md:text-sm text-ivory/75 mt-1 italic font-body">{category.phrase}</p>
            </div>
          </div>
          {/* Hover highlight */}
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500" />
        </div>
      </Link>
    </motion.div>
  )
}

export default function CategoryShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const enabledCategories = categories.filter(c => c.enabled).sort((a, b) => a.order - b.order)

  return (
    <section className="section-padding py-section bg-cream/50" id="categories">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label mb-3">WHAT WE MAKE</p>
          <h2 className="font-display text-section text-cocoa">
            Something for every<br className="hidden md:block" /> celebration.
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {enabledCategories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
