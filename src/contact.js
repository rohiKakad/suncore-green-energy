// Single source of truth for business contact details
// Primary number – used for calls, WhatsApp and website enquiries
export const PHONE_DISPLAY = '+91 95959 56731'
export const PHONE_TEL     = 'tel:9595956731'
export const WHATSAPP_NUMBER = '919595956731'  // receives website enquiries

// Secondary number – shown as an alternate contact
export const PHONE2_DISPLAY = '+91 90969 00576'
export const PHONE2_TEL     = 'tel:9096900576'
export const EMAIL = 'suncoregreen@gmail.com'
export const CAREERS_EMAIL = EMAIL  // receives job applications
export const INSTAGRAM_HANDLE = 'suncore_green_energy'
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`

export function whatsappLink(message, number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
