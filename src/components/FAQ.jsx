import { useState } from 'react'
import { ChevronDownIcon } from './icons.jsx'
import useReveal from '../hooks/useReveal.js'
import './FAQ.css'

const FAQ_GROUPS = [
  {
    label: 'Loan Approval',
    items: [
      {
        q: 'How long does loan approval take?',
        a: 'Most applications are approved within 24-48 hours once your documents are submitted. Disbursal to the dealer usually follows within 2-3 working days after approval.'
      },
      {
        q: 'What is the minimum credit score required?',
        a: "We work with multiple lending partners, so even applicants with a limited or modest credit history are often able to find a suitable plan. We'll review your profile and let you know honestly what's possible."
      },
      {
        q: 'Can I get a loan for a used car?',
        a: 'Yes. We arrange finance for both new and pre-owned cars across all the brands listed on this site, including private resale vehicles in many cases.'
      }
    ]
  },
  {
    label: 'EMI & Interest',
    items: [
      {
        q: 'What interest rate will I get?',
        a: 'Rates currently start from 8.5% per annum and depend on your credit profile, loan tenure and down payment. The EMI calculator above gives a realistic estimate to plan around.'
      },
      {
        q: 'Can I prepay or foreclose my loan early?',
        a: 'Most of our lending partners allow part-prepayment or full foreclosure after a minimum lock-in period, sometimes with a small charge. We will confirm the exact terms for your specific lender before you sign.'
      },
      {
        q: 'Is there a processing fee?',
        a: "Yes, lenders typically charge a one-time processing fee, usually a small percentage of the loan amount. We disclose this upfront — there are no hidden charges added later."
      }
    ]
  },
  {
    label: 'Documentation',
    items: [
      {
        q: 'What documents do I need to apply?',
        a: 'Generally: ID proof (Aadhaar/PAN), address proof, recent income proof (salary slips or ITR for self-employed), bank statements, and a passport-size photo. We will give you an exact checklist for your case.'
      },
      {
        q: 'Do I need a guarantor or co-applicant?',
        a: 'Not always. It depends on your income and the loan amount. Adding a co-applicant can sometimes help you qualify for a better rate or higher loan amount.'
      },
      {
        q: 'Can self-employed individuals apply?',
        a: 'Yes, self-employed applicants are welcome. You will typically need to show ITR filings or bank statements for the last 1-2 years instead of salary slips.'
      }
    ]
  }
]

export default function FAQ() {
  const [openKey, setOpenKey] = useState('Loan Approval-0')
  const [ref, inView] = useReveal()

  return (
    <section id="faq" className="section faq">
      <div className="container">
        <div className="section-head center reveal in-view">
          <span className="eyebrow">Common Questions</span>
          <h2 className="section-title">Everything You Need To Know</h2>
          <p className="section-sub">Straight answers about approval, EMI and paperwork.</p>
        </div>

        <div ref={ref} className={`faq-content reveal ${inView ? 'in-view' : ''}`}>
          {FAQ_GROUPS.map((group) => (
            <div key={group.label} className="faq-group">
              <h3 className="faq-group-label">{group.label}</h3>
              <div className="faq-list">
                {group.items.map((item, i) => {
                  const key = `${group.label}-${i}`
                  const isOpen = openKey === key
                  return (
                    <div key={key} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        className="faq-question"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        aria-expanded={isOpen}
                      >
                        {item.q}
                        <ChevronDownIcon className="faq-chevron" />
                      </button>
                      <div className="faq-answer">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
