export const WHATSAPP_NUMBER = '916383606847';
export const WHATSAPP_DISPLAY = '+91 63836 06847';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hi Varahi Fashion, I would like to enquire about your stitching services.';

/**
 * Generates an official WhatsApp chat URL targeting Varahi Fashion's business number.
 */
export function buildWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  const encoded = encodeURIComponent(message || DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
