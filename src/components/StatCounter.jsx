import { useRef } from "react";
import { useStatCounter } from "../hooks/useStatCounter";

/**
 * Animated stat counter component.
 * Triggers counting animation when it enters the viewport.
 */
export default function StatCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  delay = 0,
}) {
  const ref = useRef(null);
  useStatCounter(ref, value, suffix, prefix);

  return (
    <div className="stat-block" data-reveal data-delay={delay}>
      <span className="stat-num" ref={ref}>
        0
      </span>
      <div className="stat-label">{label}</div>
    </div>
  );
}
