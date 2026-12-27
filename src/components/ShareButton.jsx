import { Share2 } from 'lucide-react'

const shareMessage = 'I recently bought a cake from Qashwa Cakes and really loved it - both the product and the service were great. If you are looking for handcrafted cakes and desserts, you should check them out: https://backrey-shop.vercel.app/'
const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`

export default function ShareButton() {
  return (
    <a
      href={shareUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Share Qashwa Cakes on WhatsApp"
      title="Share Qashwa Cakes"
      className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-[70] grid h-14 w-14 place-items-center rounded-full bg-cocoa text-ivory shadow-lg transition-colors hover:bg-warm-brown focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel md:bottom-6 md:right-6"
    >
      <Share2 size={21} strokeWidth={1.8} />
    </a>
  )
}
