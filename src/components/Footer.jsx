import { FacebookIcon, InstagramIcon, PhoneIcon, WhatsAppIcon, MapPinIcon } from './icons.jsx'
import { COMPANY, buildWhatsAppLink, buildTelLink } from '../utils/helpers.js'
import './Footer.css'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Why Us' },
  { href: '#emi-calculator', label: 'EMI Calculator' },
  { href: '#cars', label: 'Cars' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="footer-logo-mark">D</span>
            <span className="footer-logo-text">
              Dzire <strong>Finance</strong>
            </span>
          </a>
          <p className="footer-tagline">
            Fast, transparent car finance for Ankleshwar and across Gujarat — new or used,
            we'll find a plan that fits.
          </p>
          <div className="footer-socials">
            <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={buildTelLink()} aria-label="Call us">
              <PhoneIcon />
            </a>
            <a href={buildWhatsAppLink('Hi Dzire Finance, I have a question.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li className="footer-address">
              <MapPinIcon /> <span>{COMPANY.address}</span>
            </li>
            <li>
              <a href={buildTelLink()}>{COMPANY.phoneDisplay}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {year} Dzire Finance. All rights reserved.</span>
          <span className="footer-bottom-note">Ankleshwar, Gujarat</span>
        </div>
      </div>
    </footer>
  )
}
