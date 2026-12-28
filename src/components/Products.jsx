'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import FloatingShapes from './FloatingShapes'

const shapes = [
  { type: 'cube', size: 45, color: 'purple', position: { top: '8%', left: '4%' }, depth: 0.4 },
  { type: 'pyramid', size: 40, color: 'blue', position: { bottom: '12%', right: '6%' }, depth: 0.35 },
  { type: 'donut', size: 55, thickness: 9, color: 'orange', position: { top: '50%', right: '3%' }, depth: 0.5 },
  { type: 'blob', size: 550, color: 'blue', position: { top: '10%', right: '-8%' }, depth: 0.1, opacity: 0.08 },
  { type: 'blob', size: 480, color: 'purple', position: { bottom: '30%', left: '-10%' }, depth: 0.12, opacity: 0.08 },
]

const products = [
  { badge: 'AI', icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /><line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" /><line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" /></svg>, title: 'AI Targeting Platform', desc: 'Contextual + behavioral targeting powered by machine learning. Reach the right user at the right moment.' },
  { badge: 'Analytics', icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.2"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /><polyline points="6 9 10 13 14 9 18 13" /></svg>, title: 'Campaign Analytics Dashboard', desc: 'Real-time reporting with granular insights. Track impressions, clicks, conversions, and ROAS in one view.' },
  { badge: 'DMP', icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>, title: 'Audience Intelligence Engine', desc: 'Predictive audience segmentation. Build lookalike models and discover high-value user cohorts.' },
  { badge: 'CTV', icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.2"><rect x="2" y="7" width="20" height="15" rx="2" /><polyline points="17 2 12 7 7 2" /><rect x="8" y="12" width="8" height="6" rx="1" /></svg>, title: 'CTV Ad Builder', desc: 'Create interactive CTV ad formats with QR overlays, shoppable elements, and dynamic creatives.' },
]

export default function Products() {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(3)

  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, products.length - perView)
  const goTo = (i) => setIndex(Math.max(0, Math.min(i, maxIndex)))

  const offset = () => {
    if (!trackRef.current?.children[0]) return 0
    return index * (trackRef.current.children[0].offsetWidth + 24)
  }

  return (
    <section className="section section--light" id="products">
      <FloatingShapes shapes={shapes} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-tag">Technology</span>
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle">Proprietary ad-tech products built to give you an unfair advantage in digital advertising.</p>
        </motion.div>

        <div className="products-carousel">
          <div ref={trackRef} className="carousel-track" style={{ transform: `translateX(-${offset()}px)` }}>
            {products.map((p, i) => (
              <motion.div key={p.title} className="product-card card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}>
                <div className="product-card-badge">{p.badge}</div>
                <div className="product-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a href="#contact" className="product-link">Learn More →</a>
              </motion.div>
            ))}
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={() => goTo(index - 1)} aria-label="Previous">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <div className="carousel-dots">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <div key={i} className={`carousel-dot ${i === index ? 'active' : ''}`} onClick={() => goTo(i)} />
              ))}
            </div>
            <button className="carousel-btn" onClick={() => goTo(index + 1)} aria-label="Next">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
