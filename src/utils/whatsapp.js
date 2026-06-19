import { WHATSAPP_PHONE } from '../config/siteConfig'

// Creates a WhatsApp link for any product, art item, or tour.
export function createWhatsAppLink(item, type = 'product') {
  const defaultMessage = type === 'tour'
    ? `היי, אני רוצה להירשם לסיור הליקוט: ${item.title}, בתאריך ${item.date}`
    : `היי, אני רוצה להזמין את המוצר: ${item.name}`
  const message = item.whatsappMessage || defaultMessage

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}
