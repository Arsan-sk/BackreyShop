import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import SmoothScroll from './providers/SmoothScroll'
import TransitionProvider from './providers/TransitionProvider'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'
import ShareButton from './components/ShareButton'
import Home from './pages/Home'
import Creations from './pages/Creations'
import Classes from './pages/Classes'
import About from './pages/About'
import Contact from './pages/Contact'
import { routePaths } from './routePaths'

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
              <Route path={routePaths.home} element={<Home />} />
              <Route path={routePaths.creations} element={<Creations />} />
              <Route path={routePaths.classes} element={<Classes />} />
              <Route path={routePaths.about} element={<About />} />
              <Route path={routePaths.contact} element={<Contact />} />
            </Routes>
          </div>
          <Footer />
          <MobileActionBar />
          <ShareButton />
        </div>
      </TransitionProvider>
    </SmoothScroll>
  )
}
