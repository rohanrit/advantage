'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import FloatingShapes from './FloatingShapes'

const shapes = [
  { type: 'pyramid', size: 45, color: 'orange', position: { top: '5%', right: '4%' }, depth: 0.35 },
  { type: 'cube', size: 30, color: 'blue', position: { bottom: '8%', left: '3%' }, depth: 0.5 },
  { type: 'blob', size: 550, color: 'purple', position: { top: '30%', right: '-12%' }, depth: 0.1, opacity: 0.07 },
  { type: 'blob', size: 400, color: 'blue', position: { bottom: '10%', left: '-5%' }, depth: 0.15, opacity: 0.07 },
]

const services = [
  { icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>, title: 'Performance Marketing', desc: 'CPL, CPA, CPS models tailored to your goals. Every dollar tracked, every conversion measured.', features: ['ROI-focused campaigns', 'Real-time bid management', 'Multi-channel attribution'] },
  { icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" /></svg>, title: 'Video Advertising', desc: 'YouTube, OTT, in-stream & out-stream video ads that captivate and convert across platforms.', features: ['High VTR optimization', 'Pre-roll & mid-roll', 'YouTube TrueView & Bumper'] },
  { icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><rect x="2" y="7" width="20" height="15" rx="2" /><polyline points="17 2 12 7 7 2" /></svg>, title: 'Connected TV (CTV)', desc: 'Full-screen, non-skippable ads on premium CTV inventory with interactive QR-based engagement.', features: ['Premium CTV inventory', 'QR-based interaction', 'Household targeting'] },
  { icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>, title: 'Programmatic Advertising', desc: 'Real-time bidding powered by AI for precision targeting at scale across formats and platforms.', features: ['RTB & private deals', 'AI-driven targeting', 'Cross-format reach'] },
  { icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>, title: 'Mobile & App Marketing', desc: 'Drive app installs, engagement, and retargeting with precision mobile campaigns.', features: ['App install campaigns', 'Deep-link retargeting', 'In-app placements'] },
  { icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>, title: 'Rich Media Ads', desc: 'Interactive, gamified creatives that break through the noise and drive engagement.', features: ['HTML5 creatives', 'Gamified ad experiences', 'Interactive formats'] },
]

export default function Services() {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(3)

  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, services.length - perView)

  const goTo = (i) => {
    const next = Math.max(0, Math.min(i, maxIndex))
    setIndex(next)
  }

  const offset = () => {
    if (!trackRef.current?.children[0]) return 0
    return index * (trackRef.current.children[0].offsetWidth + 24)
  }

  return (
    <section className="section section--light" id="services">
      <FloatingShapes shapes={shapes} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">End-to-end advertising solutions engineered for measurable performance across every screen.</p>
        </motion.div>

        <div className="services-carousel">
          <div ref={trackRef} className="carousel-track" style={{ transform: `translateX(-${offset()}px)` }}>
            {services.map((s, i) => (
              <motion.div key={s.title} className="service-card card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}>
                <div className="service-card-glow" />
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="service-features">
                  {s.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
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
