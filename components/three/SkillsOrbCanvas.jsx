import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getTechBadgeTexture } from '../../utils/canvasTextures';
import WebGLErrorBoundary from '../ui/WebGLErrorBoundary';

const SKILL_NODES = [
  { type: 'react', category: 'Frontend', pos: [0, 1.35, 0.35] },
  { type: 'js', category: 'Frontend', pos: [-1.45, 0.65, 0.65] },
  { type: 'html', category: 'Frontend', pos: [-1.65, -0.55, -0.2] },
  { type: 'css', category: 'Frontend', pos: [-0.85, -1.3, 0.45] },
  { type: 'node', category: 'Backend', pos: [1.45, 0.72, 0.45] },
  { type: 'db', category: 'Database', pos: [1.55, -0.55, -0.15] },
  { type: 'three', category: 'Frontend', pos: [0.1, 0.05, 1.25] },
  { type: 'code', category: 'Backend', pos: [0.85, -1.25, 0.5] },
  { type: 'figma', category: 'Tools', pos: [0.05, 1.15, -1.05] },
];

function OrbitNode({
  node,
  index,
  activeCategory,
  hoveredSkill,
  scrollProgressRef,
  reducedMotion,
}) {
  const meshRef = useRef();
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const texture = useMemo(() => getTechBadgeTexture(node.type), [node.type]);

  const isHighlighted =
    activeCategory === 'all' ||
    activeCategory === node.category ||
    (hoveredSkill && hoveredSkill.toLowerCase().includes(node.type));

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const scrollP = scrollProgressRef?.current ?? 0;
    const expansion = 1 + Math.sin(scrollP * Math.PI) * 0.22;
    const base = node.pos;
    meshRef.current.position.x = base[0] * expansion;
    meshRef.current.position.z = base[2] * expansion;
    meshRef.current.position.y =
      base[1] * expansion + (reducedMotion ? 0 : Math.sin(t * 1.4 + index) * 0.12);

    meshRef.current.lookAt(state.camera.position);

    const targetScale = isHighlighted ? 0.56 : 0.36;
    targetVec.set(targetScale, targetScale, targetScale);
    meshRef.current.scale.lerp(targetVec, Math.min(1, delta * 6));
  });

  return (
    <mesh ref={meshRef} position={node.pos}>
      <boxGeometry args={[1, 1, 0.14]} />
      <meshStandardMaterial
        map={texture}
        roughness={0.25}
        metalness={0.2}
        transparent
        opacity={isHighlighted ? 1 : 0.42}
        emissive="#ff5e14"
        emissiveIntensity={isHighlighted ? 0.14 : 0.02}
      />
    </mesh>
  );
}

function ConstellationGroup({
  activeCategory,
  hoveredSkill,
  pointerRef,
  scrollProgressRef,
  reducedMotion,
}) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const scrollP = scrollProgressRef?.current ?? 0;

    if (!reducedMotion) {
      groupRef.current.rotation.y = t * 0.18 + scrollP * Math.PI * 1.5;
    }
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      py * -0.22 + (scrollP - 0.5) * 0.65,
      Math.min(1, delta * 4)
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      px * 0.15 + scrollP * 0.35,
      Math.min(1, delta * 4)
    );
  });

  return (
    <group ref={groupRef}>
      {/* Central wireframe sphere & glowing ember core */}
      <mesh>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshStandardMaterial
          color="#ff5e14"
          emissive="#ff4500"
          emissiveIntensity={1.1}
          roughness={0.25}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#ff7a29" wireframe transparent opacity={0.14} />
      </mesh>

      {SKILL_NODES.map((node, i) => (
        <OrbitNode
          key={node.type}
          node={node}
          index={i}
          activeCategory={activeCategory}
          hoveredSkill={hoveredSkill}
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

export default function SkillsOrbCanvas({
  capabilities,
  activeCategory,
  hoveredSkill,
  scrollProgressRef,
}) {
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

  if (!capabilities.webglSupported) {
    return (
      <div className="flex h-full items-center justify-center rounded-3xl border border-white/10 bg-charcoal/50 p-8 text-center">
        <div>
          <p className="font-display text-lg font-semibold text-white">Interactive Tech Stack</p>
          <p className="mt-1 text-sm text-white/60">Select any category to inspect tools</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      }}
      className="h-full w-full select-none"
    >
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          dpr={capabilities.dpr}
          frameloop={inView ? 'always' : 'never'}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[4, 3, 4]} intensity={2.2} color="#fff0e0" />
          <pointLight position={[-3, -3, 2]} intensity={2} color="#ff5e14" />
          <ConstellationGroup
            activeCategory={activeCategory}
            hoveredSkill={hoveredSkill}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={capabilities.prefersReducedMotion}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
