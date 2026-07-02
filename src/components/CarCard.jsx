import CarImage from './CarImage.jsx'
import { FuelIcon, CalendarIcon, ArrowRightIcon } from './icons.jsx'
import { calculateEMI, formatINR, buildWhatsAppLink } from '../utils/helpers.js'
import './CarCard.css'

export default function CarCard({ car }) {
  const estimatedEmi = calculateEMI(car.price * 0.85, 9.5, 60)

  const message = `Hi Dzire Finance, I'm interested in financing a ${car.year} ${car.brand} ${car.model} (${formatINR(
    car.price
  )}). Could you share the loan options available?`

  return (
    <article className="car-card lift">
      <div className="car-card-media">
        <CarImage src={car.image} brand={car.brand} alt={`${car.brand} ${car.model}`} />
        {car.tag && <span className="car-card-tag">{car.tag}</span>}
      </div>

      <div className="car-card-body">
        <div className="car-card-head">
          <h3 className="car-card-title">
            {car.brand} {car.model}
          </h3>
          <span className="car-card-type">{car.type}</span>
        </div>

        <div className="car-card-meta">
          <span className="pill pill-navy">
            <FuelIcon /> {car.fuel}
          </span>
          <span className="pill pill-navy">
            <CalendarIcon /> {car.year}
          </span>
        </div>

        <div className="car-card-price-row">
          <div>
            <span className="car-card-price-label">Starting Price</span>
            <span className="car-card-price">{formatINR(car.price)}</span>
          </div>
          <div className="car-card-emi">
            <span className="car-card-price-label">EMI from</span>
            <span className="car-card-emi-value">{formatINR(estimatedEmi)}/mo*</span>
          </div>
        </div>

        <a
          href={buildWhatsAppLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline btn-block car-card-cta"
        >
          Enquire Now <ArrowRightIcon />
        </a>
      </div>
    </article>
  )
}
