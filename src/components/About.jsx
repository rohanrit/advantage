'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import FloatingShapes from './FloatingShapes'

const shapes = [
  { type: 'cube', size: 40, color: 'blue', position: { top: '8%', right: '5%' }, depth: 0.3, rotate: { x: 20, y: -25 } },
  { type: 'donut', size: 60, thickness: 10, color: 'orange', position: { bottom: '10%', left: '4%' }, depth: 0.5, rotate: { x: 50, z: 40 } },
  { type: 'pyramid', size: 35, color: 'purple', position: { top: '60%', right: '8%' }, depth: 0.4, rotate: { x: -12, y: 30 } },
  { type: 'blob', size: 500, color: 'blue', position: { top: '20%', left: '-10%' }, depth: 0.1, opacity: 0.08 },
  { type: 'blob', size: 450, color: 'orange', position: { bottom: '5%', right: '-5%' }, depth: 0.12, opacity: 0.08 },
]

const cards = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    ),
    number: 10,
    suffix: '+',
    label: 'Years of Experience',
    desc: 'Deep expertise in performance marketing, video, and CTV advertising ecosystems.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>
    ),
    number: 200,
    suffix: '+',
    label: 'Brands Served',
    desc: 'Trusted by 200+ brands across verticals — from startups to Fortune 500 enterprises.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></svg>
    ),
    number: 30,
    suffix: '+',
    label: 'Countries Reached',
    desc: 'Multi-country campaign management with localized targeting and compliance.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>
    ),
    number: null,
    label: 'AI-Powered Targeting',
    desc: 'Machine learning algorithms for real-time bid optimization and audience segmentation.',
  },
]

const flows = [
  { label: 'Data Collection', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" /></svg> },
  { label: 'AI Targeting', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg> },
  { label: 'Campaign Launch', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg> },
  { label: 'Optimization', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg> },
  { label: 'Growth & Scale', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg> },
]

const arrow = (
  <svg width="40" height="12" viewBox="0 0 40 12"><path d="M0 6h36m-4-4l4 4-4 4" stroke="var(--primary)" strokeWidth="1.5" fill="none" /></svg>
)

function Counter({ target, suffix }) {
  const ref = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true
        gsap.to({ v: 0 }, {
          v: target,
          duration: 2,
          ease: 'power3.out',
          onUpdate: function () { el.textContent = Math.round(this.targets()[0].v) + suffix },
        })
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, suffix])

  return <h3 ref={ref} className="about-card-number">0</h3>
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function About() {
  return (
    <section className="section section--white" id="about">
      <FloatingShapes shapes={shapes} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag">About Us</span>
          <h2 className="section-title">Who We Are</h2>
          <p className="section-subtitle">A decade of transforming digital advertising with data-driven precision and creative excellence.</p>
        </motion.div>

        <div className="about-grid">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              className="about-card card"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <div className="about-card-icon">{card.icon}</div>
              {card.number != null ? (
                <Counter target={card.number} suffix={card.suffix} />
              ) : (
                <h3 className="about-card-number" style={{ fontSize: '1.3rem' }}>AI-Powered</h3>
              )}
              <p className="about-card-label">{card.label}</p>
              <p className="about-card-desc">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="about-infographic"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="infographic-flow">
            {flows.map((flow, i) => (
              <div key={flow.label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div className="flow-step">
                  <div className="flow-icon">{flow.icon}</div>
                  <span>{flow.label}</span>
                </div>
                {i < flows.length - 1 && <div className="flow-connector">{arrow}</div>}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
