import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import About from './pages/About'
import Contact from './pages/Contact'

function NotFound() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-50">Page not found</h1>
        <p className="mt-4 text-slate-400">The page you&apos;re looking for doesn&apos;t exist.</p>
        <a href="/" className="mt-8 inline-flex text-sm font-medium text-brand-400 hover:text-brand-300">Go back home</a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
