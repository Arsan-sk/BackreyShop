import { useEffect, useState } from 'react'
import { MessageCircle, ShoppingBag } from 'lucide-react'
import { getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import TransitionLink from './TransitionLink'

export default function MobileActionBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let featuredVisible = false
    let finalVisible = false
    const update = () => setVisible(featuredVisible && !finalVisible)
    const featuredObserver = new IntersectionObserver(([entry]) => {
      featuredVisible = entry.isIntersecting
      update()
    }, { threshold: 0.08 })
    const finalObserver = new IntersectionObserver(([entry]) => {
      finalVisible = entry.isIntersecting
      update()
    }, { threshold: 0.08 })
    const featured = document.getElementById('featured-creations')
    const finalCta = document.querySelector('[data-final-cta]')
    if (featured) featuredObserver.observe(featured)
    if (finalCta) finalObserver.observe(finalCta)
    return () => {
      featuredObserver.disconnect()
      finalObserver.disconnect()
    }
  }, [])

  return (
    <div className={`mobile-action-bar safe-bottom transition-transform duration-500 md:hidden ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
      <a
        href={getWhatsAppUrl(whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp flex-1 text-xs !py-3 !rounded-xl"
      >
        <MessageCircle size={16} />
        WhatsApp
      </a>
      <TransitionLink
        to="/contact"
        className="btn-primary flex-1 text-xs !py-3 !rounded-xl"
      >
        <ShoppingBag size={16} />
        Order
      </TransitionLink>
    </div>
  )
}
