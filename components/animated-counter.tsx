"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  label: string;
};

export function AnimatedCounter({
  value,
  suffix = "",
  label
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(value);
      return;
    }

    if (!inView) {
      return;
    }

    let animationFrame = 0;
    let startTime: number | null = null;
    const duration = 1200;

    const tick = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.round(value * progress));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(tick);
      }
    };

    animationFrame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationFrame);
    };
  }, [inView, shouldReduceMotion, value]);

  return (
    <div ref={ref} className="card-surface p-6">
      <div className="font-heading text-4xl font-extrabold text-brand-primary sm:text-5xl">
        {count}
        {suffix}
      </div>
      <p className="mt-3 text-sm font-medium text-brand-muted sm:text-base">
        {label}
      </p>
    </div>
  );
}
