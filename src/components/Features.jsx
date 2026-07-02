import { ClockIcon, TrendingDownIcon, HeadsetIcon, ShieldIcon } from './icons.jsx'
import useReveal from '../hooks/useReveal.js'
import './Features.css'

const FEATURES = [
  {
    icon: ClockIcon,
    title: 'Fast Approval',
    desc: 'Get a decision in as little as 24 hours, with most paperwork handled digitally so you spend less time waiting.'
  },
  {
    icon: TrendingDownIcon,
    title: 'Low Interest Rates',
    desc: 'Rates starting from 8.5%* per annum, negotiated across multiple lending partners to keep your EMI light.'
  },
  {
    icon: HeadsetIcon,
    title: 'Trusted Support',
    desc: 'A local Ankleshwar team that answers calls and WhatsApp messages directly — no call centres, no run-around.'
  },
  {
    icon: ShieldIcon,
    title: 'Best Deals',
    desc: 'We compare offers across brands and lenders so you always get a finance plan matched to your budget.'
  }
]

export default function Features() {
  const [ref, inView] = useReveal()

  return (
    <section id="features" className="section features">
      <div className="container">
        <div className="section-head center reveal in-view">
          <span className="eyebrow">Why Dzire Finance</span>
          <h2 className="section-title">Finance That Respects Your Time And Your Budget</h2>
          <p className="section-sub">
            Four reasons hundreds of families and first-time buyers in Ankleshwar choose us for
            their car loan.
          </p>
        </div>

        <div ref={ref} className={`features-grid reveal ${inView ? 'in-view' : ''}`}>
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="feature-card lift">
                <div className="feature-icon">
                  <Icon />
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
