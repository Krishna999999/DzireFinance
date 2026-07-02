import { useState } from 'react'
import { CarIcon } from './icons.jsx'
import './CarImage.css'

// Distinct gradient + accent per brand so the placeholder grid still feels
// varied and intentional even before real photos are added.
const BRAND_THEME = {
  Maruti: { from: '#0A1522', to: '#1f3a55', accent: '#E36A2D' },
  Hyundai: { from: '#0A1522', to: '#173f52', accent: '#1FA968' },
  Tata: { from: '#0A1522', to: '#2a2f55', accent: '#E36A2D' },
  Kia: { from: '#0A1522', to: '#3a2740', accent: '#C9A961' },
  Toyota: { from: '#0A1522', to: '#1c4a3a', accent: '#1FA968' },
  Mahindra: { from: '#0A1522', to: '#3d2a1f', accent: '#E36A2D' }
}

export default function CarImage({ src, alt, brand }) {
  const [failed, setFailed] = useState(false)
  const theme = BRAND_THEME[brand] || { from: '#0A1522', to: '#16324a', accent: '#E36A2D' }

  const showPlaceholder = !src || failed

  return (
    <div className="car-image">
      {!showPlaceholder && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}

      {showPlaceholder && (
        <div
          className="car-image-fallback"
          style={{ background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}
          role="img"
          aria-label={alt}
        >
          <div className="car-image-glow" style={{ background: theme.accent }} />
          <CarIcon className="car-image-icon" style={{ color: theme.accent }} />
          <span className="car-image-brand">{brand}</span>
        </div>
      )}
    </div>
  )
}
