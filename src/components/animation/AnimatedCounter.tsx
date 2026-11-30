"use client";

import { useRef, useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Progressive-enhanced metric counter:
 * - Renders the true value on SSR and before intersection.
 * - Counts up once on viewport entry using IntersectionObserver + rAF.
 * - Respects prefers-reduced-motion.
 */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 0.75,
  className = "",
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || hasAnimatedRef.current || typeof window === "undefined") {
      setDisplayValue(value);
      return;
    }

    const el = containerRef.current;
    if (!el || !("IntersectionObserver" in window)) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const totalMs = duration * 1000;

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / totalMs);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(eased * value));

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplayValue(value);
          }
        };

        setDisplayValue(0);
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, duration, prefersReduced]);

  return (
    <span ref={containerRef} className={`tabular-nums ${className}`}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}
