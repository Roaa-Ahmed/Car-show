import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollProgress'
import { initSmoothScroll, scrollToTop } from './lib/scroll'
import { Home } from './pages/Home'
import { Rent } from './pages/Rent'
import { RentCar } from './pages/RentCar'
import { Buy } from './pages/Buy'
import { BuyCar } from './pages/BuyCar'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => {
    scrollToTop(true)
  }, [pathname])
  return null
}

export function App() {
  const location = useLocation()

  useEffect(() => initSmoothScroll(), [])

  return (
    <div className="app">
      <ScrollReset />
      <Header />
      <ScrollProgress />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/rent" element={<Rent />} />
          <Route path="/rent/:slug" element={<RentCar />} />
          <Route path="/buy" element={<Buy />} />
          <Route path="/buy/:slug" element={<BuyCar />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
