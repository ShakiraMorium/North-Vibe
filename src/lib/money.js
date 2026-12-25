export function formatMoney(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateSubtotal(items = []) {
  return items.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
}
