'use client'

import { motion } from 'framer-motion'
import FloatingShapes from './FloatingShapes'

const shapes = [
  { type: 'donut', size: 70, thickness: 12, color: 'purple', position: { top: '10%', right: '5%' }, depth: 0.4 },
  { type: 'cube', size: 35, color: 'orange', position: { bottom: '15%', left: '5%' }, depth: 0.3 },
  { type: 'blob', size: 600, color: 'orange', position: { top: '40%', left: '-10%' }, depth: 0.12, opacity: 0.06 },
  { type: 'blob', size: 500, color: 'purple', position: { bottom: '20%', right: '-10%' }, depth: 0.08, opacity: 0.06 },
]

const steps = [
  {
    num: '01',
    title: 'Awareness',
    desc: 'Build massive reach through OTT, Video, and CTV campaigns. Get your brand in front of millions on premium screens.',
    tags: ['OTT', 'Video', 'CTV'],
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>,
  },
  {
    num: '02',
    title: 'Consideration',
    desc: 'Engage your audience with rich media, interactive formats, and compelling creatives that drive consideration.',
    tags: ['Rich Media', 'Engagement'],
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>,
  },
  {
    num: '03',
    title: 'Conversion',
    desc: 'Retarget high-intent users with performance ads. Drive clicks, installs, and purchases with optimized CPA campaigns.',
    tags: ['Retargeting', 'Performance'],
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>,
  },
  {
    num: '04',
    title: 'Optimization',
    desc: 'Continuous analytics, KPI dashboards, and AI-powered optimization to maximize every campaign dollar.',
    tags: ['Analytics', 'KPI Dashboards'],
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
  },
]

export default function Funnel() {
  return (
    <section className="section section--white" id="funnel">
      <FloatingShapes shapes={shapes} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-tag">Strategy</span>
          <h2 className="section-title">The Ad Funnel</h2>
          <p className="section-subtitle">A full-funnel approach designed to move your audience from first impression to loyal customer.</p>
        </motion.div>

        <div className="funnel-timeline">
          <div className="funnel-line" />
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="funnel-step"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="funnel-step-marker"><span>{step.num}</span></div>
              <div className="funnel-step-content card">
                <div className="funnel-step-icon">{step.icon}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <div className="funnel-tags">
                    {step.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
