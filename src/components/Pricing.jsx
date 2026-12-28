'use client'

import { motion } from 'framer-motion'
import FloatingShapes from './FloatingShapes'

const shapes = [
  { type: 'donut', size: 65, thickness: 11, color: 'purple', position: { top: '8%', left: '4%' }, depth: 0.4 },
  { type: 'cube', size: 35, color: 'orange', position: { bottom: '12%', right: '5%' }, depth: 0.35 },
  { type: 'blob', size: 580, color: 'purple', position: { top: '50%', left: '-15%' }, depth: 0.1, opacity: 0.08 },
  { type: 'blob', size: 500, color: 'orange', position: { bottom: '10%', right: '-8%' }, depth: 0.15, opacity: 0.08 },
]

const check = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>

const plans = [
  {
    tier: 'Starter',
    desc: 'For small businesses & startups',
    currency: '$',
    amount: '1,499',
    period: '/month',
    featured: false,
    features: ['Campaign setup & launch', '1 platform (YouTube or Display)', 'Monthly performance reports', 'Basic optimization', 'Email support'],
    cta: 'Get Started',
  },
  {
    tier: 'Growth',
    desc: 'For scaling brands',
    currency: '$',
    amount: '3,999',
    period: '/month',
    featured: true,
    features: ['Multi-platform campaigns', 'Video + Display + CTV', 'Weekly optimization & reports', 'AI targeting engine access', 'Dedicated account manager', 'Creative consultation'],
    cta: 'Get Started',
  },
  {
    tier: 'Enterprise',
    desc: 'Custom solutions for large brands',
    currency: '',
    amount: 'Custom',
    period: '',
    featured: false,
    features: ['All platforms & formats', 'Full-funnel strategy', 'Real-time analytics dashboard', 'Creative production team', 'Dedicated pod (strategist + analyst)', 'SLA-backed performance'],
    cta: 'Get Custom Plan',
  },
]

export default function Pricing() {
  return (
    <section className="section section--light" id="pricing">
      <FloatingShapes shapes={shapes} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-tag">Plans</span>
          <h2 className="section-title">Subscription Plans</h2>
          <p className="section-subtitle">Flexible plans designed to scale with your business. Start small, grow big.</p>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.tier}
              className={`pricing-card card ${plan.featured ? 'pricing-card--featured' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {plan.featured && <div className="pricing-popular">Most Popular</div>}
              <div className="pricing-tier">{plan.tier}</div>
              <div className="pricing-desc">{plan.desc}</div>
              <div className="pricing-price">
                {plan.currency && <span className="price-currency">{plan.currency}</span>}
                <span className="price-amount">{plan.amount}</span>
                {plan.period && <span className="price-period">{plan.period}</span>}
              </div>
              <ul className="pricing-features">
                {plan.features.map((f) => (
                  <li key={f}>{check} {f}</li>
                ))}
              </ul>
              <a href="#contact" className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'} btn-block`}>
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
