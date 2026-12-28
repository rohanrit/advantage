'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import FloatingShapes from './FloatingShapes'

const heroShapes = [
  { type: 'cube', size: 55, color: 'orange', position: { top: '12%', left: '6%' }, depth: 0.4, rotate: { x: -25, y: 35 } },
  { type: 'donut', size: 90, thickness: 15, color: 'purple', position: { top: '18%', right: '8%' }, depth: 0.6, rotate: { x: 55, z: 25 } },
  { type: 'pyramid', size: 50, color: 'blue', position: { bottom: '22%', left: '12%' }, depth: 0.35, rotate: { x: -15, y: 20 } },
  { type: 'cube', size: 35, color: 'purple', position: { bottom: '15%', right: '15%' }, depth: 0.5, rotate: { x: 15, y: -20 } },
  { type: 'donut', size: 50, thickness: 8, color: 'orange', position: { top: '55%', left: '3%' }, depth: 0.25, rotate: { x: 70, z: 45 } },
  { type: 'pyramid', size: 40, color: 'orange', position: { top: '8%', right: '30%' }, depth: 0.45, rotate: { x: -5, y: 40 } },
  { type: 'blob', size: 600, color: 'orange', position: { top: '-10%', left: '-5%' }, depth: 0.1, opacity: 0.12 },
  { type: 'blob', size: 500, color: 'purple', position: { bottom: '10%', right: '-5%' }, depth: 0.15, opacity: 0.1 },
]

const stats = [
  { target: 500, suffix: 'M+', label: 'Impressions Delivered' },
  { target: 10, suffix: 'x', label: 'Average ROAS' },
  { target: 200, suffix: '+', label: 'Brands Served' },
]

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

function AnimatedCounter({ target, suffix }) {
  const ref = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true
          gsap.to({ val: 0 }, {
            val: target,
            duration: 2,
            ease: 'power3.out',
            onUpdate: function () {
              el.textContent = Math.round(this.targets()[0].val) + suffix
            },
          })
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, suffix])

  return <span ref={ref} className="hero-stat-number">0</span>
}

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <FloatingShapes shapes={heroShapes} />

      <motion.div
        className="hero-container"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <div className="hero-content">
          <motion.div className="hero-badge" variants={fadeUp}>
            <span className="badge-dot" />
            AI-Powered Ad Technology
          </motion.div>

          <motion.h1 className="hero-title" variants={fadeUp}>
            Precision Ads That Drive<br />
            <span className="gradient-text">Real Business Growth</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={fadeUp}>
            Run high-performance campaigns across Video, OTT, and Connected TV — powered by data, optimized for ROI.
          </motion.p>

          <motion.div className="hero-cta-group" variants={fadeUp}>
            <a href="#contact" className="btn btn-primary" id="heroCta1">
              <span>Start Campaign</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </a>
            <a href="#contact" className="btn btn-outline" id="heroCta2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
              <span>Book Free Strategy Call</span>
            </a>
          </motion.div>

          <motion.div className="hero-stats" variants={fadeUp}>
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div className="hero-visual" variants={fadeUp}>
          <div className="hero-infographic">
            <div className="infographic-center">
              <div className="center-pulse" />
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /><line x1="2" y1="12" x2="22" y2="12" /></svg>
            </div>
            <div className="orbit-ring orbit-ring--1">
              {[0, 120, 240].map((angle) => (
                <div key={angle} className="orbit-node node-device" style={{ '--angle': `${angle}deg` }}>
                  {angle === 0 && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>}
                  {angle === 120 && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="2" y1="20" x2="22" y2="20" /></svg>}
                  {angle === 240 && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="15" rx="2" /><polyline points="17 2 12 7 7 2" /></svg>}
                </div>
              ))}
            </div>
            <div className="orbit-ring orbit-ring--2">
              {[45, 135, 225, 315].map((angle) => (
                <div key={angle} className="orbit-node node-action" style={{ '--angle': `${angle}deg` }}>
                  {angle === 45 && <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--primary)" stroke="none"><polygon points="5 3 19 12 5 21 5 3" /></svg>}
                  {angle === 135 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="8" height="8" rx="1" /><rect x="14" y="2" width="8" height="8" rx="1" /><rect x="2" y="14" width="8" height="8" rx="1" /><rect x="14" y="14" width="4" height="4" rx="0.5" /></svg>}
                  {angle === 225 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>}
                  {angle === 315 && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="hero-scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
        </div>
      </div>
    </section>
  )
}
