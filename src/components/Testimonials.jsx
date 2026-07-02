import { useEffect, useState } from 'react'
import { StarIcon } from './icons.jsx'
import useReveal from '../hooks/useReveal.js'
import './Testimonials.css'

const TESTIMONIALS = [
  {
    name: 'Ramesh Patel',
    location: 'Ankleshwar',
    car: 'Maruti Dzire',
    quote:
      'Got my Dzire financed in two days with almost no paperwork hassle. The team explained every charge upfront, nothing hidden.',
    rating: 5
  },
  {
    name: 'Priya Shah',
    location: 'Bharuch',
    car: 'Hyundai Creta',
    quote:
      'Compared three finance options before this. Dzire Finance gave the lowest EMI and the staff actually called back when promised.',
    rating: 5
  },
  {
    name: 'Vikram Solanki',
    location: 'Ankleshwar',
    car: 'Tata Nexon',
    quote:
      'First time buying a car and they walked me through the whole loan process patiently. Approval came faster than I expected.',
    rating: 5
  },
  {
    name: 'Anjali Desai',
    location: 'Valia',
    car: 'Maruti Baleno',
    quote:
      'Used their EMI calculator first to plan my budget, then applied — the actual EMI matched what the site showed almost exactly.',
    rating: 4
  },
  {
    name: 'Suresh Rana',
    location: 'Ankleshwar',
    car: 'Mahindra Bolero',
    quote:
      'Needed financing for a used Bolero for my business. They sorted documentation and disbursal within the week.',
    rating: 5
  }
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [ref, inView] = useReveal()

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length)
    }, 5500)
    return () => clearInterval(id)
  }, [])

  const current = TESTIMONIALS[index]

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <div className="section-head center reveal in-view">
          <span className="eyebrow">Customer Stories</span>
          <h2 className="section-title">Real Buyers, Real Approvals</h2>
          <p className="section-sub">A few words from people we've helped get behind the wheel.</p>
        </div>

        <div ref={ref} className={`testimonial-stage reveal ${inView ? 'in-view' : ''}`}>
          <div className="testimonial-card glass-light" key={current.name}>
            <div className="testimonial-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className={i < current.rating ? 'star-on' : 'star-off'} />
              ))}
            </div>
            <p className="testimonial-quote">"{current.quote}"</p>
            <div className="testimonial-footer">
              <div className="testimonial-avatar">{current.name.charAt(0)}</div>
              <div>
                <div className="testimonial-name">{current.name}</div>
                <div className="testimonial-meta">
                  {current.location} · Financed a {current.car}
                </div>
              </div>
            </div>
          </div>

          <div className="testimonial-dots">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                className={`testimonial-dot ${i === index ? 'is-active' : ''}`}
                aria-label={`Show testimonial from ${t.name}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
