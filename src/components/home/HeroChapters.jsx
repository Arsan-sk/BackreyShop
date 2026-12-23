import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { heroChapters, getWhatsAppUrl, whatsappMessages } from '../../data/siteData'
import useBreakpoint from '../../lib/useBreakpoint'
import StoryPicture from '../ui/StoryPicture'
import ImageScrim from '../ui/ImageScrim'

export default function HeroChapters() {
  const { isMobile } = useBreakpoint()
  const chapter = heroChapters[0]

  return (
    <section id="hero" data-nav-theme="dark" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-cocoa">
      <div className="absolute inset-0">
        <StoryPicture slot={chapter.slot} alt={chapter.alt} focalDesktop={chapter.focalDesktop} focalMobile={chapter.focalMobile} fetchPriority="high" loading="eager" />
      </div>
      <ImageScrim variant={isMobile ? 'top' : 'full'} />

      {isMobile ? (
        <div className="absolute inset-x-4 inset-y-0 z-10 flex items-center justify-center sm:inset-x-8">
          <div className="w-full max-w-xl rounded-[24px] border border-ivory/15 bg-cocoa/52 p-5 text-ivory shadow-[0_20px_60px_rgba(20,14,11,.18)] backdrop-blur-[14px] sm:p-7">
            <p className="mb-3 text-[10px] tracking-[0.24em] text-butter">HANDCRAFTED WITH LOVE</p>
            <h1 className="font-display text-[clamp(2rem,9.5vw,3.25rem)] leading-[0.95]">Cakes made to be <em className="text-butter">remembered.</em></h1>
            <p className="mt-3 text-sm leading-relaxed text-ivory/90 sm:text-base">Handcrafted cakes and desserts from a home kitchen.</p>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6">
              <Link to="/creations" className="flex min-h-12 items-center justify-center rounded-full bg-ivory px-3 text-xs font-medium text-cocoa">Explore</Link>
              <a href={getWhatsAppUrl(whatsappMessages.general)} className="flex min-h-12 items-center justify-center rounded-full border border-ivory/50 px-3 text-xs text-ivory">WhatsApp</a>
            </div>
          </div>
        </div>
      ) : (
        <div className="absolute inset-y-0 left-16 right-20 z-10 flex max-w-5xl flex-col items-start justify-center text-ivory">
          <p className="mb-4 text-xs tracking-[0.25em] text-butter">HANDCRAFTED WITH LOVE</p>
          <h1 className="font-display max-w-5xl text-[clamp(3.5rem,8.5vw,9rem)] leading-[0.92] [text-shadow:0_1px_2px_rgba(0,0,0,.35),0_8px_32px_rgba(0,0,0,.35)]">Cakes made to be<br /><em className="text-butter">remembered.</em></h1>
          <p className="mt-5 max-w-md text-base text-ivory/92">Handcrafted cakes and desserts from a home kitchen.</p>
          <div className="mt-8 flex gap-3">
            <Link to="/creations" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ivory px-6 text-sm font-medium text-cocoa">Explore creations <ArrowRight size={15} /></Link>
            <a href={getWhatsAppUrl(whatsappMessages.general)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/50 px-6 text-sm text-ivory"><MessageCircle size={15} /> WhatsApp</a>
          </div>
        </div>
      )}
    </section>
  )
}
