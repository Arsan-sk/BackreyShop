import { forwardRef, useCallback, useState, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowRight, MessageCircle, Filter } from 'lucide-react'
import { products, categories, getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import FallbackImage from '../components/ui/FallbackImage'

const ProductCard = forwardRef(function ProductCard({ product, index }, forwardedRef) {
  const ref = useRef(null)
  const setCardRef = useCallback((node) => {
    ref.current = node
    if (typeof forwardedRef === 'function') forwardedRef(node)
    else if (forwardedRef) forwardedRef.current = node
  }, [forwardedRef])
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const imageSrc = product.images && product.images.length > 0 ? product.images[0] : null

  return (
    <motion.div
      ref={setCardRef}
      layout
      className="group card-hover rounded-2xl overflow-hidden bg-white flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="aspect-product overflow-hidden bg-cream relative">
        {imageSrc ? (
          <FallbackImage
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-cream to-butter/30 flex items-center justify-center">
            <span className="font-display text-warm-brown/25 text-base text-center px-3">{product.name}</span>
          </div>
        )}
      </div>

      <div className="p-4 md:p-5 flex flex-col flex-grow justify-between">
        <div>
          <p className="label text-[10px] mb-1">{product.category.toUpperCase()}</p>
          <h3 className="font-display text-base md:text-lg font-medium text-cocoa mb-1">{product.name}</h3>
          <p className="text-warm-brown/60 text-sm leading-relaxed line-clamp-3">{product.description}</p>

          {product.customizable && (
            <span className="inline-block text-[10px] tracking-wider uppercase text-caramel bg-caramel/5 px-2 py-0.5 rounded mt-2 font-medium">
              Customizable
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-warm-brown/5">
          {product.priceLabel && (
            <span className="text-xs text-warm-brown/40">{product.priceLabel}</span>
          )}
          <a
            href={getWhatsAppUrl(whatsappMessages.product(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cream/70 px-4 text-sm font-medium text-caramel transition-colors hover:text-cocoa md:min-h-0 md:rounded-none md:bg-transparent md:px-0 md:text-xs"
          >
            <MessageCircle size={12} />
            Enquire
          </a>
        </div>
      </div>
    </motion.div>
  )
})

export default function Creations() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true })

  const enabledProducts = products.filter(p => p.enabled)
  const enabledCategories = categories.filter(c => c.enabled).sort((a, b) => a.order - b.order)

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return enabledProducts
    return enabledProducts.filter(p => p.category === activeCategory)
  }, [activeCategory, enabledProducts])

  const setCategory = (id) => {
    if (id === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: id })
    }
  }

  return (
    <motion.main data-nav-theme="light" className="pt-[calc(5rem+env(safe-area-inset-top))] md:pt-24" initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
      {/* Page Header */}
      <section className="section-padding py-12 md:py-20 bg-ivory">
        <motion.div
          ref={headerRef}
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="label mb-3">OUR CREATIONS</p>
          <h1 className="font-display text-hero text-cocoa mb-4">
            Every cake tells<br className="hidden md:block" /> a story.
          </h1>
          <p className="text-warm-brown/60 text-base md:text-lg max-w-xl leading-relaxed">
            Browse our collection of handcrafted cakes, desserts, and sweet creations. Each one made with care, ready to be customised for your occasion.
          </p>
        </motion.div>
      </section>

      {/* Filter + Grid */}
      <section className="section-padding py-10 md:py-16 bg-ivory">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="category-filter sticky top-[calc(4rem+env(safe-area-inset-top))] z-30 mb-8 bg-ivory/90 py-2 backdrop-blur md:top-20 md:mb-12">
            <button
              onClick={() => setCategory('all')}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'bg-cocoa text-ivory'
                  : 'bg-white text-warm-brown/60 hover:bg-cream border border-warm-brown/10'
              }`}
            >
              All
            </button>
            {enabledCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-cocoa text-ivory'
                    : 'bg-white text-warm-brown/60 hover:bg-cream border border-warm-brown/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Product Count */}
          <p className="text-xs text-warm-brown/40 mb-6">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'creation' : 'creations'}
          </p>

          {/* Grid */}
          <div className="product-grid">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </AnimatePresence>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="font-display text-xl text-warm-brown/40">No creations in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </motion.main>
  )
}
