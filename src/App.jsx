import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import { SimplePage, NotFound } from './pages/SimplePages'

// Jump back to the top when moving between pages
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Pages still to be built out. Each gets its own file as it's written.
const STUBS = [
  { path: '/services', eyebrow: 'Services', title: 'Window cleaning for homes and businesses' },
  { path: '/services/residential', eyebrow: 'Residential', title: 'Residential window cleaning' },
  { path: '/services/commercial', eyebrow: 'Commercial', title: 'Commercial window cleaning' },
  { path: '/about', eyebrow: 'About us', title: 'Locally run, on the North Shore' },
  { path: '/service-areas', eyebrow: 'Service areas', title: "Where we work on Sydney's North Shore" },
  { path: '/quote', eyebrow: 'Free quote', title: 'Get a free quote' },
  { path: '/contact', eyebrow: 'Contact', title: 'Get in touch' },
  { path: '/privacy', eyebrow: 'Legal', title: 'Privacy Policy' },
  { path: '/terms', eyebrow: 'Legal', title: 'Terms and Conditions' },
]

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {STUBS.map((p) => (
            <Route key={p.path} path={p.path} element={<SimplePage {...p} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
