import { useEffect, useState } from "react";

/**
 * Adds "scrolled" class to the nav when the page scrolls past 20px.
 * Returns the scrolled boolean so the nav component can apply the class.
 */
export function useNavScroll(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);

  return scrolled;
}
