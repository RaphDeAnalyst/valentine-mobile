const nairaFormatter = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 })

export function formatNaira(price) {
  const amount = Number(price)
  return Number.isFinite(amount) ? `₦${nairaFormatter.format(amount)}` : ''
}
