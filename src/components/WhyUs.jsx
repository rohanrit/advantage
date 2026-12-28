'use client'

import { motion } from 'framer-motion'
import FloatingShapes from './FloatingShapes'

const shapes = [
  { type: 'pyramid', size: 50, color: 'orange', position: { top: '10%', left: '5%' }, depth: 0.35 },
  { type: 'donut', size: 45, thickness: 8, color: 'blue', position: { bottom: '10%', right: '6%' }, depth: 0.45 },
  { type: 'blob', size: 500, color: 'orange', position: { top: '20%', right: '-5%' }, depth: 0.08, opacity: 0.07 },
  { type: 'blob', size: 450, color: 'blue', position: { bottom: '40%', left: '-12%' }, depth: 0.1, opacity: 0.07 },
]

const items = [
  { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>, title: '99%+ Brand Safety', desc: 'Industry-leading brand safety measures with premium inventory verification and fraud protection.' },
  { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>, title: 'Transparent Reporting', desc: 'Real-time dashboards with complete transparency. No hidden fees, no black-box metrics.' },
  { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>, title: 'AI Optimization Engine', desc: 'Machine learning that gets smarter with every impression. Continuous campaign optimization 24/7.' },
  { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>, title: 'Cross-Platform Reach', desc: 'Mobile, Web, OTT, CTV — reach your audience wherever they are, on every device and screen.' },
  { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>, title: 'Creative + Media In-House', desc: 'End-to-end capabilities. Strategy, creatives, media buying, and analytics all under one roof.' },
  { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><polyline points="20 6 9 17 4 12" /></svg>, title: 'Dedicated Account Team', desc: 'Hands-on support with a dedicated strategist, analyst, and creative lead for every account.' },
]

export default function WhyUs() {
  return (
    <section className="section section--white" id="why-us">
      <FloatingShapes shapes={shapes} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-tag">Advantage</span>
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">The competitive edge your advertising strategy has been missing.</p>
        </motion.div>

        <div className="why-grid">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              className="why-card card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="why-card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
