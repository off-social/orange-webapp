/** Analytics globals, loaded in the root layout. Absent until they load. */
interface Window {
  /** Google Analytics' gtag.js. */
  gtag?: (...args: unknown[]) => void;
  /** Meta Pixel. */
  fbq?: (...args: unknown[]) => void;
}
