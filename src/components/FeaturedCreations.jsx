import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { products, getWhatsAppUrl, whatsappMessages } from '../data/siteData'

function ProductCard({ product, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const imageSrc = product.images && product.images.length > 0 ? product.images[0] : null

  return (
    <motion.div
      ref={ref}
      className="group card-hover rounded-2xl overflow-hidden bg-white flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Image */}
      <div className="aspect-product overflow-hidden bg-cream relative">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-cream to-butter/30 flex items-center justify-center">
            <span className="font-display text-warm-brown/30 text-lg text-center px-4">{product.name}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 md:p-5 flex flex-col flex-grow justify-between">
        <div>
          <p className="label text-[10px] mb-1">{product.category.toUpperCase()}</p>
          <h3 className="font-display text-lg md:text-xl font-medium text-cocoa mb-1">{product.name}</h3>
          <p className="text-warm-brown/60 text-sm leading-relaxed line-clamp-2">{product.description}</p>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-warm-brown/5">
          {product.priceLabel && (
            <span className="text-xs text-warm-brown/50 font-body">{product.priceLabel}</span>
          )}
          <a
            href={getWhatsAppUrl(whatsappMessages.product(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-caramel hover:text-cocoa transition-colors duration-300"
          >
            Order
            <ArrowRight size={12} />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function FeaturedCreations() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const featured = products.filter(p => p.featured && p.enabled).slice(0, 6)

  return (
    <section className="section-padding py-section bg-ivory" id="featured-creations">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label mb-3">OUR CREATIONS</p>
          <h2 className="font-display text-section text-cocoa">
            A little difficult<br className="hidden md:block" /> to resist.
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link to="/creations" className="btn-secondary">
            See all creations
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
