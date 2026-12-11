import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor({ disabled = false }) {
  const dotRef = useRef();
  const ringRef = useRef();
  const hoveredRef = useRef(false);
  const visibleRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (disabled) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, [data-cursor="hover"]')
      );
      if (isInteractive !== hoveredRef.current) {
        hoveredRef.current = isInteractive;
        setHovered(isInteractive);
      }
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          hoveredRef.current ? 1.65 : 1
        })`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`custom-cursor-layer pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 h-8 w-8 rounded-full border transition-[border-color,background-color] duration-200 ${
          hovered
            ? 'border-ember-400 bg-ember-500/15 shadow-ember-sm'
            : 'border-white/30 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
          hovered ? 'bg-ember-400' : 'bg-white'
        }`}
      />
    </div>
  );
}
