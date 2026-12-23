import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import SmoothScroll from './providers/SmoothScroll'
import TransitionProvider from './providers/TransitionProvider'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'
import Home from './pages/Home'
import Creations from './pages/Creations'
import Classes from './pages/Classes'
import About from './pages/About'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()

  return (
    <SmoothScroll>
      <TransitionProvider>
        <div className="min-h-screen bg-ivory">
          <Preloader />
          <ScrollToTop />
          <Navbar />
          <div className="relative z-10 bg-ivory">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/creations" element={<Creations />} />
              <Route path="/classes" element={<Classes />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          <Footer />
          <MobileActionBar />
        </div>
      </TransitionProvider>
    </SmoothScroll>
  )
}
