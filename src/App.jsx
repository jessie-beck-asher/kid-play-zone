import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Attractions from './components/Attractions.jsx'
import Pricing from './components/Pricing.jsx'
import Parties from './components/Parties.jsx'
import Visit from './components/Visit.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import PauseMotion from './components/PauseMotion.jsx'
import BookParty from './components/BookParty.jsx'
import Checkout from './components/Checkout.jsx'

// Minimal hash-based router: '#/book-party' and '#/checkout' swap in their
// own pages, any other hash (including in-page anchors like '#pricing')
// stays on the single-page home layout.
const getRoute = () => {
  if (window.location.hash.startsWith('#/book-party')) return 'book-party'
  if (window.location.hash.startsWith('#/checkout')) return 'checkout'
  return 'home'
}

export default function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (route === 'book-party' || route === 'checkout') {
      window.scrollTo(0, 0)
    } else {
      // returning from the booking page: the anchor target only exists after
      // the home sections render, so the browser's native jump misses it
      const id = window.location.hash.slice(1)
      if (id) {
        requestAnimationFrame(() =>
          document.getElementById(id)?.scrollIntoView()
        )
      }
    }
  }, [route])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Nav onLightPage={route !== 'home'} />
      <main id="main" tabIndex={-1}>
        {route === 'book-party' ? (
          <BookParty />
        ) : route === 'checkout' ? (
          <Checkout />
        ) : (
          <>
            <Hero />
            <Marquee />
            <Attractions />
            <Pricing />
            <Parties />
            <Visit />
            <FAQ />
          </>
        )}
      </main>
      <Footer />
      {route === 'home' && <PauseMotion />}
    </>
  )
}
