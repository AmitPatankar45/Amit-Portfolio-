import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { getGlassPanelTexture, getTechBadgeTexture } from '../../utils/canvasTextures';

const ORBIT_BADGES = [
  { type: 'react', radius: 2.05, speed: 0.34, angle: 0.9, yAmp: 0.18, yBase: 0.95, scale: 0.4 },
  { type: 'three', radius: 2.15, speed: 0.3, angle: 2.35, yAmp: 0.2, yBase: 0.55, scale: 0.4 },
  { type: 'html', radius: 2.1, speed: 0.32, angle: 3.6, yAmp: 0.16, yBase: -0.35, scale: 0.36 },
  { type: 'node', radius: 2.18, speed: 0.28, angle: 4.85, yAmp: 0.18, yBase: -0.65, scale: 0.38 },
  { type: 'db', radius: 2.02, speed: 0.35, angle: 5.8, yAmp: 0.16, yBase: -0.1, scale: 0.36 },
];

function TechBadgeMesh({ config, index, pointerRef, scrollProgressRef, reducedMotion }) {
  const groupRef = useRef();
  const texture = useMemo(() => getTechBadgeTexture(config.type), [config.type]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const scrollP = scrollProgressRef?.current ?? 0;
    const angle = config.angle + (reducedMotion ? 0 : t * config.speed) + scrollP * 2.4;
    const radiusExpand = config.radius + scrollP * 0.45;
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;

    groupRef.current.position.x = Math.cos(angle) * radiusExpand + px * 0.12;
    // Keep orbital depth behind/wide of mascot torso so badges never intersect his held card
    groupRef.current.position.z = Math.sin(angle) * (radiusExpand * 0.48) - 0.65;
    groupRef.current.position.y =
      config.yBase +
      (reducedMotion ? 0 : Math.sin(t * 1.3 + index * 1.1) * config.yAmp) +
      py * 0.08 +
      scrollP * (index % 2 === 0 ? 0.4 : -0.3);

    // Gentle billboard toward camera with dynamic tilt
    groupRef.current.lookAt(state.camera.position);
    groupRef.current.rotation.z = Math.sin(t * 0.9 + index) * 0.08 + scrollP * 0.35;
  });

  return (
    <group ref={groupRef} scale={config.scale}>
      <mesh castShadow>
        <boxGeometry args={[1, 1, 0.14]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.25}
          metalness={0.25}
          emissive="#ff6b2b"
          emissiveIntensity={0.08}
        />
      </mesh>
    </group>
  );
}

function GlassLightningBolt({ position, rotation, scale = 1, scrollProgressRef, scrollDir = 1 }) {
  const meshRef = useRef();
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.18, 0.75);
    shape.lineTo(-0.32, 0.04);
    shape.lineTo(0.04, 0.04);
    shape.lineTo(-0.18, -0.75);
    shape.lineTo(0.36, -0.02);
    shape.lineTo(0.0, -0.02);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 4,
    });
    geo.center();
    return geo;
  }, []);

  React.useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame(() => {
    if (!meshRef.current) return;
    const scrollP = scrollProgressRef?.current ?? 0;
    meshRef.current.position.y = position[1] + scrollP * 0.75 * scrollDir;
    meshRef.current.rotation.y = rotation[1] + scrollP * 1.6 * scrollDir;
    meshRef.current.rotation.z = rotation[2] + scrollP * 0.45 * scrollDir;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.45}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale} geometry={geometry}>
        <meshPhysicalMaterial
          color="#ff4d1a"
          emissive="#ff3300"
          emissiveIntensity={0.75}
          roughness={0.12}
          metalness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.08}
          transparent
          opacity={0.88}
        />
      </mesh>
    </Float>
  );
}

function FloatingGlassPanels({ pointerRef, reducedMotion }) {
  const codePanelRef = useRef();
  const perfPanelRef = useRef();
  const codeTex = useMemo(() => getGlassPanelTexture('code'), []);
  const perfTex = useMemo(() => getGlassPanelTexture('perf'), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;

    if (codePanelRef.current) {
      codePanelRef.current.position.y =
        -0.88 + (reducedMotion ? 0 : Math.sin(t * 1.1) * 0.08) + py * 0.12;
      codePanelRef.current.position.x = -1.68 + px * 0.18;
      codePanelRef.current.rotation.y = 0.28 + px * 0.12;
    }
    if (perfPanelRef.current) {
      perfPanelRef.current.position.y =
        1.18 + (reducedMotion ? 0 : Math.cos(t * 1.0) * 0.07) + py * 0.1;
      perfPanelRef.current.position.x = 1.72 + px * 0.15;
      perfPanelRef.current.rotation.y = -0.35 + px * 0.1;
    }
  });

  return (
    <>
      <mesh ref={codePanelRef} position={[-1.68, -0.88, 0.35]} rotation={[0.06, 0.28, -0.04]}>
        <planeGeometry args={[1.18, 0.72]} />
        <meshBasicMaterial map={codeTex} transparent opacity={0.92} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={perfPanelRef} position={[1.72, 1.18, -0.25]} rotation={[-0.08, -0.35, 0.04]}>
        <planeGeometry args={[1.05, 0.64]} />
        <meshBasicMaterial map={perfTex} transparent opacity={0.88} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

function AmbientEmberParticles({ count = 110, reducedMotion }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#ff5e14');
    const c2 = new THREE.Color('#ffb347');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5.6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4.5 - 0.8;

      const mixed = c1.clone().lerp(c2, Math.random());
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  const spriteTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,140,60,0.8)');
    grad.addColorStop(1, 'rgba(255,94,20,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  React.useEffect(() => {
    return () => {
      spriteTex.dispose();
    };
  }, [spriteTex]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.11}
        map={spriteTex}
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function OrbitalTechBadges({
  pointerRef,
  scrollProgressRef,
  particleCount = 110,
  isMobile = false,
  reducedMotion = false,
}) {
  const ringsRef = useRef();

  const haloTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
    grad.addColorStop(0, 'rgba(255, 130, 50, 0.55)');
    grad.addColorStop(0.42, 'rgba(255, 72, 10, 0.24)');
    grad.addColorStop(1, 'rgba(255, 60, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  React.useEffect(() => {
    return () => haloTexture.dispose();
  }, [haloTexture]);

  useFrame((state) => {
    if (!ringsRef.current) return;
    const t = state.clock.elapsedTime;
    const scrollP = scrollProgressRef?.current ?? 0;
    ringsRef.current.rotation.z = (reducedMotion ? 0 : t * 0.06) + scrollP * 1.4;
    ringsRef.current.rotation.x = 1.25 - scrollP * 0.55;
    ringsRef.current.rotation.y = 0.22 + scrollP * 0.45;
  });

  return (
    <group>
      {/* Glowing orange circular portal halo behind the mascot */}
      <group position={[0.15, 0.3, -1.05]}>
        <mesh position={[0, 0, -0.08]}>
          <planeGeometry args={[4.4, 4.4]} />
          <meshBasicMaterial
            map={haloTexture}
            transparent
            opacity={0.9}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh>
          <ringGeometry args={[1.38, 1.41, 72]} />
          <meshBasicMaterial color="#ff6b26" transparent opacity={0.38} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <ringGeometry args={[1.95, 1.97, 72]} />
          <meshBasicMaterial color="#ff8a47" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <ringGeometry args={[2.5, 2.52, 72]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.11} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Tilted 3D Orbital Guide Rings */}
      <group ref={ringsRef} position={[0.15, 0.25, -0.2]} rotation={[1.25, 0.22, 0]}>
        <mesh>
          <torusGeometry args={[2.02, 0.008, 8, 96]} />
          <meshBasicMaterial color="#ff7a29" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[0.35, 0.4, 0]}>
          <torusGeometry args={[2.28, 0.006, 8, 96]} />
          <meshBasicMaterial color="#ffb347" transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Orbiting 3D Tech Icons */}
      {ORBIT_BADGES.map((badge, idx) => (
        <TechBadgeMesh
          key={badge.type}
          config={badge}
          index={idx}
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Sculpted Glowing Orange-Red 3D Glass Lightning Bolts safely inside visible frame */}
      <GlassLightningBolt
        position={[1.82, 1.36, -0.15]}
        rotation={[0.2, -0.35, -0.28]}
        scale={isMobile ? 0.56 : 0.7}
        scrollProgressRef={scrollProgressRef}
        scrollDir={1}
      />
      {!isMobile && (
        <GlassLightningBolt
          position={[-4.65, -1.25, 0.25]}
          rotation={[-0.15, 0.4, 0.35]}
          scale={0.66}
          scrollProgressRef={scrollProgressRef}
          scrollDir={-1}
        />
      )}

      {/* Floating Ember Particles */}
      <AmbientEmberParticles count={particleCount} reducedMotion={reducedMotion} />
    </group>
  );
}
