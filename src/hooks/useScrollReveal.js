import { useEffect, useRef } from "react";

/**
 * Replicates the IntersectionObserver scroll-reveal pattern from main.js.
 * Elements with `data-reveal` attribute fade up when entering the viewport.
 */
export function useScrollReveal(containerRef) {
  useEffect(() => {
    const container = containerRef?.current ?? document;
    const reveals = container.querySelectorAll("[data-reveal]");
    if (!reveals.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            const delay = Number(target.dataset.delay) || 0;
            setTimeout(() => target.classList.add("revealed"), delay);
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}
