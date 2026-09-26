import { MessageCircle, ShoppingBag } from 'lucide-react'
import { getWhatsAppUrl, whatsappMessages } from '../data/siteData'
import { Link } from 'react-router-dom'

export default function MobileActionBar() {
  return (
    <div className="mobile-action-bar safe-bottom">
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
