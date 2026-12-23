import { useEffect, useState } from 'react'
import { MessageCircle, ShoppingBag } from 'lucide-react'
import { getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import { Link } from 'react-router-dom'

export default function MobileActionBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const featured = document.getElementById('featured-creations')
      const finalCta = document.querySelector('[data-final-cta]')
      const featuredTop = featured?.getBoundingClientRect().top ?? Infinity
      const finalRect = finalCta?.getBoundingClientRect()
      const overFinal = finalRect ? finalRect.top < window.innerHeight * 0.8 && finalRect.bottom > 0 : false
      setVisible(featuredTop < window.innerHeight * 0.8 && !overFinal)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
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
      <Link
        to="/contact"
        className="btn-primary flex-1 text-xs !py-3 !rounded-xl"
      >
        <ShoppingBag size={16} />
        Order
      </Link>
    </div>
  )
}
