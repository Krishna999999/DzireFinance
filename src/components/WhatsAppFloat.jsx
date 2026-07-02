import { WhatsAppIcon } from './icons.jsx'
import { buildWhatsAppLink } from '../utils/helpers.js'
import './WhatsAppFloat.css'

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppLink("Hi Dzire Finance, I'd like to know more about car loan options.")}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with Dzire Finance on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  )
}
