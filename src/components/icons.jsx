// Lightweight inline SVG icons — keeps the dependency footprint at zero
// (no icon package to install), and every icon inherits color via currentColor.

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}

export function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

export function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path
        fill="currentColor"
        d="M17.47 14.38c-.29-.15-1.71-.84-1.97-.94-.27-.1-.46-.15-.65.15-.2.29-.75.94-.92 1.13-.17.2-.34.22-.63.07-.29-.14-1.22-.45-2.32-1.43-.86-.76-1.43-1.71-1.6-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.05-.51-.1-.15-.92-2.21-1.07-2.51-.15-.29-.31-.25-.43-.25-.11 0-.46-.06-.71-.06-.24 0-.63.09-.86.34-.24.25-.92.91-.92 2.21 0 1.3.92 2.56 1.05 2.74.13.17 1.79 2.79 4.45 3.85 2.66 1.07 2.66.71 3.13.66.47-.05 1.51-.61 1.73-1.21.22-.6.22-1.11.15-1.21-.07-.1-.27-.16-.55-.32z"
      />
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.93.55 3.73 1.5 5.27L2 22l4.97-1.6a9.86 9.86 0 0 0 5.07 1.39h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.07h-.01a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.1 1 1.02-2.99-.2-.31a8.14 8.14 0 0 1-1.27-4.39c0-4.5 3.66-8.16 8.17-8.16 2.18 0 4.23.85 5.77 2.39a8.1 8.1 0 0 1 2.39 5.77c0 4.51-3.67 8.17-8.18 8.17z"
      />
    </svg>
  )
}

export function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...props}>
      <path
        fill="currentColor"
        d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.16 8.44 9.94v-7.03H7.9v-2.9h2.54V9.84c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.78 8.43-4.94 8.43-9.94z"
      />
    </svg>
  )
}

export function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export function SearchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export function FuelIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
      <path d="M4 21V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v13" />
      <path d="M4 11h8" />
      <path d="M14 9.5 17 12v6a1.6 1.6 0 0 0 3.2 0v-5.2a2 2 0 0 0-.6-1.43L17 9" />
      <path d="M2 21h16" />
    </svg>
  )
}

export function CalendarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
      <rect x="3" y="4.5" width="18" height="16" rx="2.4" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
    </svg>
  )
}

export function RupeeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
      <path d="M6 4h12M6 9h12M6 4c4.5 0 8 1.4 8 5s-3.5 5-8 5h-1l9 6" />
    </svg>
  )
}

export function ChevronDownIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function StarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path d="M12 2.5l2.95 6.3 6.93.78-5.16 4.73 1.39 6.82L12 17.9l-6.1 3.23 1.38-6.82L2.12 9.58l6.93-.78z" />
    </svg>
  )
}

export function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M12 2.5 4.5 5.5v6c0 5 3.2 8.4 7.5 10 4.3-1.6 7.5-5 7.5-10v-6z" />
      <path d="m8.7 12.2 2.3 2.3 4.3-4.6" />
    </svg>
  )
}

export function ClockIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 1.9" />
    </svg>
  )
}

export function TrendingDownIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M3 6.5 10 13.5l3.5-3.5L21 17.5" />
      <path d="M21 11.5v6h-6" />
    </svg>
  )
}

export function HeadsetIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M4 13v-1a8 8 0 1 1 16 0v1" />
      <rect x="2.6" y="13" width="4.4" height="6.5" rx="1.6" />
      <rect x="17" y="13" width="4.4" height="6.5" rx="1.6" />
      <path d="M19.4 19.5a4.6 4.6 0 0 1-4.6 4.1h-2" />
    </svg>
  )
}

export function CarIcon(props) {
  return (
    <svg viewBox="0 0 64 40" {...props}>
      <path
        d="M6 27c0-2 1.5-3.6 3.4-4.2l4.4-6.3A6 6 0 0 1 18.7 14h20.6a6 6 0 0 1 4.9 2.5l4.4 6.3C50.5 23.4 52 25 52 27v4.2c0 1.5-1.2 2.8-2.8 2.8H8.8A2.8 2.8 0 0 1 6 31.2z"
        fill="currentColor"
        opacity="0.92"
      />
      <path d="M13 22h38" stroke="rgba(255,255,255,0.5)" strokeWidth="1.4" />
      <circle cx="17" cy="33.5" r="4.6" fill="#0B1C2D" />
      <circle cx="17" cy="33.5" r="2" fill="#cbd5e1" />
      <circle cx="45" cy="33.5" r="4.6" fill="#0B1C2D" />
      <circle cx="45" cy="33.5" r="2" fill="#cbd5e1" />
    </svg>
  )
}

export function ArrowRightIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function CheckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
      <path d="m5 13 4 4 10-11" />
    </svg>
  )
}

export function MapPinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...props}>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  )
}

export function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.4" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}
