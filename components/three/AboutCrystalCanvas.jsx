import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import WebGLErrorBoundary from '../ui/WebGLErrorBoundary';

function CrystalSculpture({ pointerRef, scrollProgressRef, reducedMotion }) {
  const outerRef = useRef();
  const coreRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const scrollP = scrollProgressRef?.current ?? 0;

    if (outerRef.current) {
      if (!reducedMotion) {
        outerRef.current.rotation.y = t * 0.25 + scrollP * Math.PI * 1.35;
        outerRef.current.rotation.x = Math.sin(t * 0.35) * 0.2 + py * 0.25 + scrollP * 0.8;
      }
      outerRef.current.rotation.z = THREE.MathUtils.lerp(
        outerRef.current.rotation.z,
        px * -0.25 + scrollP * 0.55,
        delta * 3
      );
      const pulseScale = 0.94 + Math.sin(scrollP * Math.PI) * 0.14;
      outerRef.current.scale.setScalar(
        THREE.MathUtils.lerp(outerRef.current.scale.x, pulseScale, Math.min(1, delta * 4))
      );
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y = -t * 0.4 - scrollP * Math.PI * 1.8;
      coreRef.current.rotation.z = t * 0.25 + scrollP * 1.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.35}>
      <group ref={outerRef}>
        <mesh>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial
            color="#ff6b26"
            wireframe
            transparent
            opacity={0.32}
            emissive="#ff4d00"
            emissiveIntensity={0.4}
          />
        </mesh>

        <mesh ref={coreRef}>
          <torusKnotGeometry args={[0.68, 0.18, 96, 20]} />
          <meshPhysicalMaterial
            color="#ff5e14"
            emissive="#8a1d00"
            emissiveIntensity={0.5}
            roughness={0.18}
            metalness={0.5}
            clearcoat={0.9}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[1.9, 0.012, 8, 80]} />
          <meshBasicMaterial color="#ffb347" transparent opacity={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

export default function AboutCrystalCanvas({ capabilities, scrollProgressRef }) {
  const containerRef = useRef();
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!capabilities.webglSupported) return null;

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      }}
      className="h-full w-full"
    >
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          dpr={capabilities.dpr}
          frameloop={inView ? 'always' : 'never'}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[3, 3, 4]} intensity={2.6} color="#ffb347" />
          <pointLight position={[-3, -2, -2]} intensity={2.2} color="#ff4500" />
          <CrystalSculpture
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={capabilities.prefersReducedMotion}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
