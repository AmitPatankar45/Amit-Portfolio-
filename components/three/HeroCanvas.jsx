import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import DeveloperMascot from './DeveloperMascot';
import OrbitalTechBadges from './OrbitalTechBadges';
import WebGLErrorBoundary from '../ui/WebGLErrorBoundary';

function ScrollCameraRig({ scrollProgressRef, baseZ }) {
  useFrame((state, delta) => {
    const scrollP = scrollProgressRef?.current ?? 0;
    const targetZ = baseZ - scrollP * 0.4;
    const targetY = 0.2 + scrollP * 0.35;
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      Math.min(1, delta * 4)
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      Math.min(1, delta * 4)
    );
    state.camera.lookAt(0, 0.15 - scrollP * 0.15, 0);
  });
  return null;
}

function HeroFallbackVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-ember-500/30 bg-gradient-to-br from-ember-500/20 via-burgundy/60 to-obsidian shadow-ember-glow">
        <div className="absolute inset-4 rounded-full border border-amberGlow/25 animate-spin [animation-duration:18s]" />
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-ember-500/20 border border-ember-400/40 text-3xl">
            👨‍💻
          </div>
          <p className="font-display text-sm font-semibold text-white">Interactive 3D Scene</p>
          <p className="text-xs text-white/60">Hardware WebGL inactive</p>
        </div>
      </div>
    </div>
  );
}

export default function HeroCanvas({ capabilities, scrollProgressRef }) {
  const containerRef = useRef();
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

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

  if (!capabilities.webglSupported) {
    return <HeroFallbackVisual />;
  }

  const isDesktop = !capabilities.isMobile && !capabilities.isTablet;
  const cameraZ = capabilities.isMobile ? 7.2 : capabilities.isTablet ? 6.6 : 6.25;
  const sceneCenterX = isDesktop ? 2.02 : -0.15;

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
        <Canvas
          shadows={!capabilities.isMobile}
          dpr={capabilities.dpr}
          frameloop={inView ? 'always' : 'never'}
          camera={{ position: [0, 0.2, cameraZ], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
        >
          {/* Warm studio + cinematic rim lighting */}
          <ambientLight intensity={0.45} color="#ffd8c2" />
          <directionalLight
            position={[3.5, 4.5, 4.5]}
            intensity={2.1}
            color="#fff2e6"
            castShadow={!capabilities.isMobile}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-2.2, 1.5, -1.5]} intensity={3.2} color="#ff4d00" distance={12} />
          <pointLight position={[3.2, -1.0, 2.5]} intensity={1.8} color="#ffb347" distance={10} />
          <spotLight
            position={[1.5, 3.8, -3.5]}
            angle={0.55}
            penumbra={0.8}
            intensity={4.5}
            color="#ff5e14"
          />

          {/* Procedural Studio Environment (zero external network fetches) */}
          <Suspense fallback={null}>
            <Environment resolution={128}>
              <Lightformer
                form="ring"
                intensity={2.4}
                color="#ff7a29"
                position={[0, 2, -3]}
                scale={[5, 5, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.8}
                color="#fff1e6"
                position={[4, 2, 3]}
                scale={[3, 4, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.1}
                color="#611809"
                position={[-4, -2, 2]}
                scale={[4, 3, 1]}
              />
            </Environment>
          </Suspense>

          <ScrollCameraRig
            scrollProgressRef={scrollProgressRef}
            baseZ={cameraZ}
          />

          <group position={[sceneCenterX, 0, 0]} scale={isDesktop ? 0.92 : 0.88}>
            <DeveloperMascot
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={capabilities.prefersReducedMotion}
            />

            <OrbitalTechBadges
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              particleCount={Math.round(115 * capabilities.particleMultiplier)}
              isMobile={!isDesktop}
              reducedMotion={capabilities.prefersReducedMotion}
            />

            {!capabilities.isMobile && (
              <ContactShadows
                position={[0.1, -1.16, 0]}
                opacity={0.48}
                scale={5}
                blur={2.4}
                far={2.5}
                color="#140400"
              />
            )}
          </group>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
