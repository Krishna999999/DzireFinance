import { useMemo, useState } from 'react'
import { RupeeIcon, WhatsAppIcon } from './icons.jsx'
import Gauge from './Gauge.jsx'
import { calculateEMI, formatINR, formatLakh, buildWhatsAppLink } from '../utils/helpers.js'
import useReveal from '../hooks/useReveal.js'
import './EMICalculator.css'

const MIN_AMOUNT = 50000
const MAX_AMOUNT = 3000000
const MIN_RATE = 7
const MAX_RATE = 18
const MIN_TENURE = 12
const MAX_TENURE = 84

function pct(value, min, max) {
  return ((value - min) / (max - min)) * 100
}

export default function EMICalculator() {
  const [amount, setAmount] = useState(800000)
  const [rate, setRate] = useState(9.5)
  const [tenure, setTenure] = useState(60)
  const [ref, inView] = useReveal()

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const emiValue = calculateEMI(amount, rate, tenure)
    const total = emiValue * tenure
    return {
      emi: emiValue,
      totalPayment: total,
      totalInterest: total - amount
    }
  }, [amount, rate, tenure])

  const principalShare = Math.min(100, Math.round((amount / totalPayment) * 100))

  const whatsappMessage = `Hi Dzire Finance, I used the EMI calculator:\nLoan Amount: ${formatINR(
    amount
  )}\nInterest Rate: ${rate}%\nTenure: ${tenure} months\nEstimated EMI: ${formatINR(
    emi
  )}/mo\nPlease help me proceed with this loan.`

  return (
    <section id="emi-calculator" className="section emi">
      <div className="container">
        <div className="section-head center reveal in-view">
          <span className="eyebrow">Plan Ahead</span>
          <h2 className="section-title">Know Your EMI Before You Walk Into The Showroom</h2>
          <p className="section-sub">
            Move the sliders to match your budget — the numbers update instantly so you can plan
            with confidence.
          </p>
        </div>

        <div ref={ref} className={`emi-panel glass-dark reveal ${inView ? 'in-view' : ''}`}>
          <div className="emi-controls">
            <div className="emi-field">
              <div className="emi-field-head">
                <label htmlFor="loanAmount">Loan Amount</label>
                <span className="emi-field-value">{formatINR(amount)}</span>
              </div>
              <input
                id="loanAmount"
                type="range"
                min={MIN_AMOUNT}
                max={MAX_AMOUNT}
                step={10000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                style={{ '--fill': `${pct(amount, MIN_AMOUNT, MAX_AMOUNT)}%` }}
              />
              <div className="emi-field-range">
                <span>{formatLakh(MIN_AMOUNT)}</span>
                <span>{formatLakh(MAX_AMOUNT)}</span>
              </div>
            </div>

            <div className="emi-field">
              <div className="emi-field-head">
                <label htmlFor="interestRate">Interest Rate (per annum)</label>
                <span className="emi-field-value">{rate.toFixed(1)}%</span>
              </div>
              <input
                id="interestRate"
                type="range"
                min={MIN_RATE}
                max={MAX_RATE}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                style={{ '--fill': `${pct(rate, MIN_RATE, MAX_RATE)}%` }}
              />
              <div className="emi-field-range">
                <span>{MIN_RATE}%</span>
                <span>{MAX_RATE}%</span>
              </div>
            </div>

            <div className="emi-field">
              <div className="emi-field-head">
                <label htmlFor="tenure">Loan Tenure</label>
                <span className="emi-field-value">
                  {tenure} mo <span className="emi-field-sub">({(tenure / 12).toFixed(1)} yrs)</span>
                </span>
              </div>
              <input
                id="tenure"
                type="range"
                min={MIN_TENURE}
                max={MAX_TENURE}
                step={6}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                style={{ '--fill': `${pct(tenure, MIN_TENURE, MAX_TENURE)}%` }}
              />
              <div className="emi-field-range">
                <span>{MIN_TENURE} mo</span>
                <span>{MAX_TENURE} mo</span>
              </div>
            </div>
          </div>

          <div className="emi-result">
            <span className="emi-result-label">Your Estimated Monthly EMI</span>
            <div className="emi-result-amount">
              <RupeeIcon />
              {formatINR(emi).replace('₹', '')}
              <span>/month</span>
            </div>

            <div className="emi-gauge-wrap">
              <Gauge
                principalPct={principalShare}
                centerValue={`${principalShare}%`}
                centerLabel="Principal"
              />
            </div>
            <div className="emi-breakup-legend">
              <span><i className="dot dot-orange" /> Principal {formatLakh(amount)}</span>
              <span><i className="dot dot-green" /> Interest {formatLakh(totalInterest)}</span>
            </div>

            <div className="emi-result-rows">
              <div className="emi-result-row">
                <span>Total Interest Payable</span>
                <strong>{formatINR(totalInterest)}</strong>
              </div>
              <div className="emi-result-row">
                <span>Total Amount Payable</span>
                <strong>{formatINR(totalPayment)}</strong>
              </div>
            </div>

            <a
              href={buildWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-block"
            >
              <WhatsAppIcon /> Apply With This EMI
            </a>
            <p className="emi-disclaimer">*Indicative only. Final EMI depends on lender approval, credit profile and processing fees.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
