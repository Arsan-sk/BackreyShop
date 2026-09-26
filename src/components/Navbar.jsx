import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import { business, getWhatsAppUrl, whatsappMessages } from '../data/siteData'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/creations', label: 'Creations' },
  { to: '/classes', label: 'Classes' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Order' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isPastHero, setIsPastHero] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  const lastScrollY = useRef(0)
  const ticking = useRef(false)

  useEffect(() => {
    // Reset state on route change
    setIsVisible(true)
    setIsOpen(false)
    lastScrollY.current = window.scrollY

    const checkHeroBoundary = () => {
      if (!isHome) {
        setIsPastHero(window.scrollY > 20)
        return
      }

      const heroEl = document.getElementById('hero')
      if (heroEl) {
        const heroBottom = heroEl.offsetTop + heroEl.offsetHeight
        // Consider past hero when the bottom of hero section has scrolled past header
        setIsPastHero(window.scrollY >= heroBottom - 100)
      } else {
        setIsPastHero(window.scrollY > window.innerHeight * 3)
      }
    }

    checkHeroBoundary()

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY
          const deltaY = currentScrollY - lastScrollY.current

          // 1. Top of page: always visible
          if (currentScrollY <= 15) {
            setIsVisible(true)
          } 
          // 2. Scrolling down: hide navbar smoothly (with small threshold to prevent micro-jitter)
          else if (deltaY > 6 && currentScrollY > 60) {
            if (!isOpen) {
              setIsVisible(false)
            }
          } 
          // 3. Scrolling up: show navbar smoothly
          else if (deltaY < -6) {
            setIsVisible(true)
          }

          // Check whether we are within cinematic hero/video or normal content
          checkHeroBoundary()

          lastScrollY.current = currentScrollY
          ticking.current = false
        })
        ticking.current = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', checkHeroBoundary, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', checkHeroBoundary)
    }
  }, [isHome, isOpen, location.pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Determine navbar appearance based on cinematic context
  const isTransparent = isHome && !isPastHero

  const navBg = isTransparent
    ? 'bg-transparent'
    : 'bg-ivory/95 backdrop-blur-xl shadow-[0_1px_0_rgba(185,130,85,0.12)]'

  const textColor = isTransparent ? 'text-white' : 'text-cocoa'

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${navBg}`}
        initial={{ y: 0 }}
        animate={{
          y: isVisible || isOpen ? 0 : -100,
          opacity: isVisible || isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          className="section-padding flex items-center justify-between h-16 md:h-20"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            to="/"
            className={`font-display text-xl md:text-2xl font-semibold ${textColor} transition-colors duration-300 drop-shadow-sm`}
          >
            {business.name}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium ${textColor} transition-colors duration-300 hover:text-caramel relative group`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[1.5px] bg-caramel transition-all duration-300 ${
                    location.pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
            <a
              href={getWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs !py-2.5 !px-5 shadow-sm"
            >
              <MessageCircle size={14} />
              Enquire
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${textColor} transition-colors duration-300 p-2`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-ivory flex flex-col items-center justify-center md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`font-display text-3xl font-medium transition-colors duration-300 ${
                      location.pathname === link.to ? 'text-caramel' : 'text-cocoa hover:text-caramel'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href={getWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
