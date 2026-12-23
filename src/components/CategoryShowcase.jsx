import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../data/siteData'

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

        <div className="mt-10 hidden h-[min(78svh,720px)] gap-2 md:flex" role="tablist" aria-label="Cake categories">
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
              <img src={category.image} alt={category.name} className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${active === index ? 'scale-100 brightness-100' : 'scale-105 brightness-[.78] saturate-[.85]'}`} />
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

        <div className="mt-10 flex flex-col gap-2 md:hidden">
          {enabled.map((category, index) => (
            <button key={category.id} type="button" onClick={() => setActive(active === index ? -1 : index)} className={`overflow-hidden rounded-2xl text-left transition-[height] duration-500 ${active === index ? 'h-[58svh]' : 'h-[76px]'}`}>
              <div className="relative h-full">
                <img src={category.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-cocoa/45" />
                <div className="absolute inset-x-0 top-0 flex h-[76px] items-center justify-between px-5 text-ivory">
                  <span className="font-display text-xl">{category.name}</span><span className="text-xs text-butter">0{index + 1}</span>
                </div>
                {active === index && (
                  <div className="absolute bottom-7 left-5 right-5 text-ivory">
                    <p className="font-display text-2xl italic text-butter">{category.phrase}</p>
                    <Link to={`/creations?category=${category.id}`} className="mt-4 inline-flex items-center gap-2 text-sm">Explore <ArrowRight size={15} /></Link>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
