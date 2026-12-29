export const DONATION_URL = import.meta.env.VITE_PAYSTACK_DONATION_URL || ''
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '233503936059'
export const CONTACT_EMAIL = 'banatulathar358@gmail.com'
export const PHONE_NUMBER = '024 700 7759'
export const WHATSAPP_DISPLAY = '050 393 6059 / 024 501 7142'
export const formatGHS = (amount) => new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS', maximumFractionDigits: 0 }).format(amount || 0)
