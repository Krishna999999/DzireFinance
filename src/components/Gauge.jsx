import './Gauge.css'

/**
 * Gauge — a semi-circular instrument-panel dial, the site's signature visual
 * motif. Renders a two-tone arc (e.g. principal vs interest share) with a
 * needle marking the split point, styled like a car's speedometer.
 */
export default function Gauge({ principalPct = 50, centerLabel, centerValue }) {
  const clamped = Math.max(0, Math.min(100, principalPct))
  const r = 80
  const cx = 110
  const cy = 108
  const trackPath = `M 26 ${cy} A ${r} ${r} 0 0 1 194 ${cy}`
  const circumference = Math.PI * r
  const principalLen = (clamped / 100) * circumference
  const interestLen = circumference - principalLen
  const needleAngle = 180 - (clamped / 100) * 180

  return (
    <div className="gauge">
      <svg viewBox="0 0 220 130" className="gauge-svg" aria-hidden="true">
        <path d={trackPath} className="gauge-track" />
        <path
          d={trackPath}
          className="gauge-seg gauge-seg-principal"
          style={{ strokeDasharray: `${principalLen} ${circumference}` }}
        />
        <path
          d={trackPath}
          className="gauge-seg gauge-seg-interest"
          style={{
            strokeDasharray: `${interestLen} ${circumference}`,
            strokeDashoffset: -principalLen
          }}
        />
        {/* tick marks every 10% */}
        {Array.from({ length: 11 }).map((_, i) => {
          const a = ((180 - i * 18) * Math.PI) / 180
          const x1 = cx + Math.cos(a) * (r + 9)
          const y1 = cy - Math.sin(a) * (r + 9)
          const x2 = cx + Math.cos(a) * (r + 15)
          const y2 = cy - Math.sin(a) * (r + 15)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="gauge-tick" />
        })}
        <g
          className="gauge-needle-group"
          style={{ transform: `rotate(${needleAngle}deg)`, transformOrigin: `${cx}px ${cy}px` }}
        >
          <line x1={cx} y1={cy} x2={cx} y2={cy - r + 20} className="gauge-needle" />
        </g>
        <circle cx={cx} cy={cy} r="6.5" className="gauge-hub" />
      </svg>

      {(centerLabel || centerValue) && (
        <div className="gauge-readout">
          {centerValue && <span className="gauge-readout-value">{centerValue}</span>}
          {centerLabel && <span className="gauge-readout-label">{centerLabel}</span>}
        </div>
      )}
    </div>
  )
}
