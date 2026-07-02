import { useState } from 'react'
import { MapPinIcon, PhoneIcon, WhatsAppIcon, MailIcon, FacebookIcon, InstagramIcon } from './icons.jsx'
import { COMPANY, buildWhatsAppLink, buildTelLink } from '../utils/helpers.js'
import useReveal from '../hooks/useReveal.js'
import './Contact.css'

const MAP_SRC =
  'https://www.google.com/maps?q=Golden+Square+GIDC+Ankleshwar+Gujarat+393002&output=embed'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', car: '', message: '' })
  const [ref, inView] = useReveal()

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const lines = [
      `Hi Dzire Finance, I'd like to enquire about a car loan.`,
      `Name: ${form.name || '-'}`,
      `Phone: ${form.phone || '-'}`,
      form.car ? `Car interested in: ${form.car}` : null,
      form.message ? `Message: ${form.message}` : null
    ].filter(Boolean)

    window.open(buildWhatsAppLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-head center reveal in-view">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="section-title">Let's Get You Behind The Wheel</h2>
          <p className="section-sub">Visit us, call, or send your details and we'll reach out the same day.</p>
        </div>

        <div ref={ref} className={`contact-grid reveal ${inView ? 'in-view' : ''}`}>
          <div className="contact-info">
            <div className="contact-info-card glass-light">
              <div className="contact-row">
                <span className="contact-icon"><MapPinIcon /></span>
                <div>
                  <span className="contact-label">Visit Us</span>
                  <span className="contact-value">{COMPANY.address}</span>
                </div>
              </div>
              <div className="contact-row">
                <span className="contact-icon"><PhoneIcon /></span>
                <div>
                  <span className="contact-label">Call Us</span>
                  <a className="contact-value contact-link" href={buildTelLink()}>{COMPANY.phoneDisplay}</a>
                </div>
              </div>
              <div className="contact-row">
                <span className="contact-icon"><WhatsAppIcon /></span>
                <div>
                  <span className="contact-label">WhatsApp</span>
                  <a
                    className="contact-value contact-link"
                    href={buildWhatsAppLink('Hi Dzire Finance, I have a question about car loans.')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message us instantly
                  </a>
                </div>
              </div>

              <div className="contact-socials">
                <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="contact-social" aria-label="Facebook">
                  <FacebookIcon />
                </a>
                <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" className="contact-social" aria-label="Instagram">
                  <InstagramIcon />
                </a>
              </div>
            </div>

            <div className="contact-map">
              <iframe
                title="Dzire Finance location"
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <form className="contact-form glass-light" onSubmit={handleSubmit}>
            <h3 className="contact-form-title">Request A Callback</h3>

            <label className="contact-field">
              <span>Full Name</span>
              <input type="text" required placeholder="Your name" value={form.name} onChange={update('name')} />
            </label>

            <label className="contact-field">
              <span>Phone Number</span>
              <input type="tel" required placeholder="10-digit mobile number" value={form.phone} onChange={update('phone')} />
            </label>

            <label className="contact-field">
              <span>Car You're Interested In (optional)</span>
              <input type="text" placeholder="e.g. Hyundai Creta" value={form.car} onChange={update('car')} />
            </label>

            <label className="contact-field">
              <span>Message (optional)</span>
              <textarea rows="3" placeholder="Tell us anything that helps" value={form.message} onChange={update('message')} />
            </label>

            <button type="submit" className="btn btn-primary btn-block">
              <MailIcon /> Send Enquiry On WhatsApp
            </button>
            <p className="contact-form-note">We'll open WhatsApp with your details pre-filled — just hit send.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
