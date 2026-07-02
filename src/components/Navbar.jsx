import { useEffect, useState } from 'react'
import {
  MenuIcon,
  CloseIcon,
  PhoneIcon,
  WhatsAppIcon,
  FacebookIcon,
  InstagramIcon
} from './icons.jsx'
import { COMPANY, buildWhatsAppLink, buildTelLink } from '../utils/helpers.js'
import './Navbar.css'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Why Us' },
  { href: '#emi-calculator', label: 'EMI Calculator' },
  { href: '#cars', label: 'Cars' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleLinkClick = () => setOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo" onClick={handleLinkClick}>
          <span className="navbar-logo-mark">D</span>
          <span className="navbar-logo-text">
            Dzire <strong>Finance</strong>
          </span>
        </a>

        <nav className="navbar-links" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <a
            href={COMPANY.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-icon-btn"
            aria-label="Dzire Finance on Facebook"
          >
            <FacebookIcon />
          </a>
          <a
            href={COMPANY.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-icon-btn"
            aria-label="Dzire Finance on Instagram"
          >
            <InstagramIcon />
          </a>
          <a href={buildTelLink()} className="navbar-icon-btn navbar-call" aria-label="Call Dzire Finance">
            <PhoneIcon />
          </a>
          <a
            href={buildWhatsAppLink("Hi Dzire Finance, I'd like to know more about car loan options.")}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-icon-btn navbar-whatsapp"
            aria-label="Chat with Dzire Finance on WhatsApp"
          >
            <WhatsAppIcon />
          </a>

          <a href="#emi-calculator" className="btn btn-primary btn-sm navbar-cta">
            Apply Now
          </a>

          <button
            className="navbar-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div className={`navbar-mobile ${open ? 'is-open' : ''}`}>
        <nav className="navbar-mobile-links">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="navbar-mobile-actions">
          <a href={buildTelLink()} className="btn btn-outline btn-block">
            <PhoneIcon /> Call Us
          </a>
          <a
            href={buildWhatsAppLink("Hi Dzire Finance, I'd like to know more about car loan options.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-block"
          >
            <WhatsAppIcon /> WhatsApp Us
          </a>
        </div>
      </div>
    </header>
  )
}
