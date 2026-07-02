export const COMPANY = {
  name: 'Dzire Finance',
  phone: '9925877711',
  phoneDisplay: '+91 99258 77711',
  whatsapp: '919925877711', // international format, no plus, for wa.me links
  address: 'Golden Square, GIDC, Ankleshwar, Gujarat 393002',
  facebook: 'https://www.facebook.com/share/1KU3b9a2xM/?mibextid=wwXIfr',
  instagram: 'https://www.instagram.com/dzire.finance'
}

/** Formats a number as Indian Rupees, e.g. 1234567 -> "₹12,34,567" */
export function formatINR(amount) {
  const n = Math.round(Number(amount) || 0)
  return '₹' + n.toLocaleString('en-IN')
}

/** Compact label for big numbers, e.g. 1850000 -> "₹18.5 Lakh" */
export function formatLakh(amount) {
  const n = Number(amount) || 0
  const lakhs = n / 100000
  const rounded = lakhs >= 100 ? lakhs.toFixed(0) : lakhs.toFixed(lakhs % 1 === 0 ? 0 : 1)
  return `₹${rounded} Lakh`
}

/**
 * Standard reducing-balance EMI formula:
 * EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 * @param {number} principal  loan amount in INR
 * @param {number} annualRate annual interest rate, percent (e.g. 9.5)
 * @param {number} months     tenure in months
 */
export function calculateEMI(principal, annualRate, months) {
  const P = Number(principal) || 0
  const months_ = Number(months) || 1
  const r = Number(annualRate) / 12 / 100

  if (r === 0) return P / months_

  const factor = Math.pow(1 + r, months_)
  const emi = (P * r * factor) / (factor - 1)
  return emi
}

export function buildWhatsAppLink(message) {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`
}

export function buildTelLink() {
  return `tel:+91${COMPANY.phone}`
}
