import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import WebGLErrorBoundary from '../ui/WebGLErrorBoundary';

function ContactField({ count = 90, scrollProgressRef, reducedMotion }) {
  const pointsRef = useRef();
  const ringRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const scrollP = scrollProgressRef?.current ?? 0;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.04 + scrollP * 1.1;
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.15 + scrollP * 0.4;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -state.clock.elapsedTime * 0.09 - scrollP * 1.6;
      ringRef.current.rotation.x = 1.15 + Math.sin(state.clock.elapsedTime * 0.4) * 0.08 - scrollP * 0.6;
      ringRef.current.rotation.y = 0.2 + scrollP * 0.5;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#ff7a29"
          transparent
          opacity={0.7}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <group ref={ringRef} position={[2.2, 0.2, -1.6]} rotation={[1.15, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[2.1, 0.014, 12, 96]} />
          <meshBasicMaterial color="#ff5e14" transparent opacity={0.28} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.45, 0.01, 12, 80]} />
          <meshBasicMaterial color="#ffb347" transparent opacity={0.2} />
        </mesh>
      </group>
    </group>
  );
}

export default function ContactParticlesCanvas({ capabilities, scrollProgressRef }) {
  const containerRef = useRef();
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
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          dpr={capabilities.dpr}
          frameloop={inView ? 'always' : 'never'}
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          gl={{ antialias: false, alpha: true }}
        >
          <ContactField
            count={Math.round(95 * capabilities.particleMultiplier)}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={capabilities.prefersReducedMotion}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
