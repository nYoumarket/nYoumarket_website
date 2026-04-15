import { useEffect, useRef } from "react";

/**
 * Animates metric bar fills when they enter the viewport.
 * Pass a ref to the container that holds .metric-fill elements.
 */
export function useMetricBars(containerRef) {
  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const fills = container.querySelectorAll(".metric-fill");
    if (!fills.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.style.width = target.dataset.width || "0%";
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.5 },
    );

    fills.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, [containerRef]);
}
