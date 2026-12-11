/**
 * The site's WhatsApp channel: one place for the number and the greeting.
 */

/** WhatsApp Business number. A different line from the sales call number. */
export const WHATSAPP_DISPLAY = "+91 74900 43336";
const WHATSAPP_NUMBER = "917490043336";
const WHATSAPP_GREETING =
  "Hi Orange O Tec, I'd like to know more about your printers.";

export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;

/**
 * Record a WhatsApp tap in Google Analytics, tagged with where on the page it
 * happened.
 */
export function trackContactClick(method: "whatsapp", location: string) {
  window.gtag?.("event", "contact_click", {
    method,
    cta_location: location,
  });
}
