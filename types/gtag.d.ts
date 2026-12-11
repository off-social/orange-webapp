/** Google Analytics' gtag.js, loaded in the root layout. Absent until it loads. */
interface Window {
  gtag?: (...args: unknown[]) => void;
}
