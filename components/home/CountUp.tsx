"use client";

import { useEffect, useRef } from "react";

/**
 * A number that counts up from zero when it scrolls into view.
 *
 * The real value is what renders, so it is what the server HTML carries:
 * crawlers, visitors without JavaScript and anyone whose script fails see the
 * true figure, never a zero. The count-up is layered on in the browser, and
 * only for a number that is still off screen: it is reset to zero there, where
 * no one sees the reset, and counts up when it comes into view. A number
 * already on screen when the page loads is left alone rather than blanked.
 *
 * The animation writes to the text node React rendered instead of going
 * through state: the markup React hydrates is always the final value, and
 * whatever happens to the animation, its last step and its cleanup both put
 * that value back.
 */
export default function CountUp({
  value,
  duration = 1800,
}: {
  value: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const text = ref.current?.firstChild;
    if (!ref.current || !text || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const box = ref.current.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;

    const final = String(value);
    let rafId = 0;
    text.nodeValue = "0";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let startTime: number | null = null;
        const step = (now: number) => {
          startTime ??= now;
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          text.nodeValue =
            progress < 1 ? String(Math.floor(eased * value)) : final;
          if (progress < 1) rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      text.nodeValue = final;
    };
  }, [value, duration]);

  return <span ref={ref}>{value}</span>;
}
