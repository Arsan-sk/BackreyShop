import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../data/siteData'
import FallbackImage from './ui/FallbackImage'

export default function CategoryShowcase() {
  const enabled = categories.filter((category) => category.enabled).sort((a, b) => a.order - b.order)
  const [active, setActive] = useState(1)

  return (
    <section className="section-padding bg-cream py-[18svh] md:py-section" id="categories" data-nav-theme="light">
      <div className="mx-auto max-w-7xl">
        <p className="label mb-3">WHAT WE MAKE</p>
        <h2 className="font-display max-w-3xl text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.95] text-cocoa">
          Something for every celebration.
        </h2>

        <div className="mt-10 hidden h-[min(78svh,720px)] gap-2 lg:flex" role="tablist" aria-label="Cake categories">
          {enabled.map((category, index) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active === index}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`relative overflow-hidden rounded-[20px] text-left transition-[flex] duration-[800ms] ease-[cubic-bezier(.16,1,.3,1)] ${active === index ? 'flex-[5.2]' : 'flex-1'}`}
            >
              <FallbackImage src={category.image} alt={category.name} className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${active === index ? 'scale-100 brightness-100' : 'scale-105 brightness-[.78] saturate-[.85]'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa/75 via-transparent to-cocoa/10" />
              {active !== index ? (
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium uppercase tracking-[.16em] text-ivory [writing-mode:vertical-rl] [rotate:180deg]">{category.name}</div>
              ) : (
                <div className="absolute bottom-7 left-7 right-7 text-ivory">
                  <p className="mb-2 text-[10px] tracking-[.2em] opacity-70">0{index + 1}</p>
                  <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none">{category.name}</h3>
                  <p className="mt-3 font-display italic text-butter">{category.phrase}</p>
                  <Link to={`/creations?category=${category.id}`} className="mt-5 inline-flex items-center gap-2 text-sm">Explore <ArrowRight size={15} /></Link>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:hidden">
          {enabled.map((category, index) => (
            <Link key={category.id} to={`/creations?category=${category.id}`} className={`group relative aspect-[4/4.6] overflow-hidden rounded-[18px] text-left ${enabled.length % 2 && index === enabled.length - 1 ? 'col-span-2 aspect-[2/1]' : ''}`}>
              <FallbackImage src={category.image} alt={category.alt || category.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/10 to-cocoa/10" />
              <span className="absolute right-3 top-3 text-[10px] tracking-[.15em] text-ivory/80">0{index + 1}</span>
              <span className="absolute bottom-4 left-4 right-3 text-ivory">
                <span className="block font-display text-lg leading-tight">{category.name}</span>
                <span className="mt-1 block text-[10px] leading-snug text-ivory/75">{category.phrase}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
