import { useEffect, useRef } from "react";

/**
 * Animates a numeric counter from 0 to the target value when the element
 * enters the viewport. Mirrors the stat counter animation in main.js.
 */
export function useStatCounter(ref, target, suffix = "", prefix = "") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const duration = 1600;
        const start = performance.now();
        const isDecimal = String(target).includes(".");

        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          const val = target * ease;
          el.textContent =
            prefix +
            (isDecimal ? val.toFixed(1) : Math.round(val).toLocaleString()) +
            suffix;
          if (progress < 1) requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
        io.unobserve(el);
      },
      { threshold: 0.5 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [ref, target, suffix, prefix]);
}
