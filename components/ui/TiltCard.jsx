import React, { useRef, useState } from 'react';

export default function TiltCard({ children, className = '', maxTilt = 9 }) {
  const cardRef = useRef();
  const [style, setStyle] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
    isHovering: false,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    setStyle({
      rotateX,
      rotateY,
      glowX: x * 100,
      glowY: y * 100,
      isHovering: true,
    });
  };

  const handleMouseLeave = () => {
    setStyle((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      isHovering: false,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${style.rotateX}deg) rotateY(${style.rotateY}deg) scale3d(${
          style.isHovering ? 1.012 : 1
        }, ${style.isHovering ? 1.012 : 1}, 1)`,
        transition: style.isHovering
          ? 'transform 0.12s ease-out'
          : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {/* Dynamic pointer-tracked orange rim spotlight */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(420px circle at ${style.glowX}% ${style.glowY}%, rgba(255, 94, 20, 0.22), transparent 55%)`,
          opacity: style.isHovering ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
      />
      {children}
    </div>
  );
}
