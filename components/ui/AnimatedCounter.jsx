import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({
  target,
  suffix = '',
  decimals = 0,
  duration = 1600,
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = eased * target;
      setCount(decimals > 0 ? Number(nextVal.toFixed(decimals)) : Math.round(nextVal));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, decimals, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? Number(count).toFixed(decimals) : count}
      {suffix}
    </span>
  );
}
