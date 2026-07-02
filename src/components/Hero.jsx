import { CarIcon, ShieldIcon, CheckIcon } from './icons.jsx'
import useReveal from '../hooks/useReveal.js'
import './Hero.css'

const STATS = [
  { value: '500+', label: 'Cars Financed' },
  { value: '8.5%*', label: 'Rates Starting From' },
  { value: '24 Hrs', label: 'Quick Approval' }
]

export default function Hero() {
  const [ref, inView] = useReveal()

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="hero-glow hero-glow-orange" />
        <div className="hero-glow hero-glow-green" />
      </div>

      <div className="container hero-inner">
        <div ref={ref} className={`hero-copy reveal ${inView ? 'in-view' : ''}`}>
          <span className="eyebrow eyebrow-light">Ankleshwar's Trusted Car Finance Partner</span>
          <h1 className="hero-title">
            Drive Home Your <span className="hero-title-accent">Dream Car</span>, Without Draining Your Savings
          </h1>
          <p className="hero-sub">
            Dzire Finance arranges fast, transparent car loans for new and used vehicles across
            Ankleshwar and Gujarat — low interest rates, minimal paperwork, and a team that
            actually picks up the phone.
          </p>

          <div className="hero-cta-row">
            <a href="#emi-calculator" className="btn btn-primary">
              Calculate My EMI
            </a>
            <a href="#cars" className="btn btn-secondary">
              Browse Cars
            </a>
          </div>

          <div className="hero-stats">
            {STATS.map((s) => (
              <div key={s.label} className="hero-stat">
                <span className="hero-stat-value">{s.value}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-card glass-dark">
            <div className="hero-car-stage">
              <div className="hero-car-floor" />
              <CarIcon className="hero-car-icon" />
            </div>

            <div className="hero-snapshot glass-dark">
              <div className="hero-snapshot-row">
                <span className="hero-snapshot-label">Estimated EMI</span>
                <span className="pill pill-green">
                  <CheckIcon /> Pre-approved
                </span>
              </div>
              <div className="hero-snapshot-amount">
                ₹11,250<span>/mo</span>
              </div>
              <div className="hero-snapshot-foot">
                <ShieldIcon className="hero-snapshot-icon" />
                On ₹8L @ 9.5% for 72 months*
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
