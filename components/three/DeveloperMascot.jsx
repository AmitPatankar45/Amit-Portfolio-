import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { getTechBadgeTexture } from '../../utils/canvasTextures';

function createHoodieChestTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 128);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 68px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('</>', 128, 66);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createLaptopScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  // Deep dark screen background with warm orange terminal glow
  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, '#140a07');
  bg.addColorStop(1, '#290d05');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  // Subtle glow orb in screen center
  const glow = ctx.createRadialGradient(280, 160, 10, 280, 160, 220);
  glow.addColorStop(0, 'rgba(255, 94, 20, 0.35)');
  glow.addColorStop(1, 'rgba(255, 94, 20, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 320);

  // Window bar
  ['#ff5e14', '#ffb347', '#ffffff'].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(28 + i * 18, 26, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Glowing code lines
  const lines = [
    { x: 32, y: 74, w: 180, c: '#ff7a29' },
    { x: 52, y: 104, w: 260, c: '#ffd8be' },
    { x: 52, y: 134, w: 210, c: '#ff5e14' },
    { x: 52, y: 164, w: 300, c: '#ffffff' },
    { x: 32, y: 194, w: 140, c: '#ffb347' },
    { x: 52, y: 224, w: 245, c: '#ff7a29' },
    { x: 32, y: 254, w: 195, c: '#ffd8be' },
  ];
  lines.forEach((l) => {
    ctx.fillStyle = l.c;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.roundRect(l.x, l.y, l.w, 12, 6);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const CURL_CLUSTERS = [
  [0, 0.52, -0.02, 0.24],
  [-0.22, 0.48, 0.05, 0.21],
  [0.22, 0.48, 0.05, 0.21],
  [-0.36, 0.34, -0.02, 0.19],
  [0.36, 0.34, -0.02, 0.19],
  [-0.12, 0.56, 0.14, 0.19],
  [0.14, 0.55, 0.14, 0.19],
  [-0.3, 0.44, 0.16, 0.17],
  [0.3, 0.44, 0.16, 0.17],
  [0, 0.42, -0.26, 0.23],
  [-0.24, 0.32, -0.25, 0.21],
  [0.24, 0.32, -0.25, 0.21],
  [-0.42, 0.18, -0.14, 0.17],
  [0.42, 0.18, -0.14, 0.17],
];

const BEARD_PUFFS = [
  [0, -0.34, 0.34, 0.2],
  [-0.17, -0.28, 0.34, 0.17],
  [0.17, -0.28, 0.34, 0.17],
  [-0.31, -0.16, 0.27, 0.15],
  [0.31, -0.16, 0.27, 0.15],
  [-0.4, -0.04, 0.14, 0.13],
  [0.4, -0.04, 0.14, 0.13],
];

export default function DeveloperMascot({ pointerRef, scrollProgressRef, reducedMotion }) {
  const rootRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftPupilRef = useRef();
  const rightPupilRef = useRef();
  const laptopRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  const chestTex = useMemo(() => createHoodieChestTexture(), []);
  const laptopScreenTex = useMemo(() => createLaptopScreenTexture(), []);
  const handCardTex = useMemo(() => getTechBadgeTexture('js'), []);

  const materials = useMemo(() => {
    return {
      skin: new THREE.MeshPhysicalMaterial({
        color: '#df9e7b',
        roughness: 0.46,
        metalness: 0.02,
        sheen: 0.32,
        sheenColor: new THREE.Color('#ff8c66'),
      }),
      nose: new THREE.MeshStandardMaterial({
        color: '#d48464',
        roughness: 0.5,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: '#2a1812',
        roughness: 0.72,
        metalness: 0.05,
      }),
      hoodie: new THREE.MeshPhysicalMaterial({
        color: '#ff5e14',
        roughness: 0.68,
        metalness: 0.04,
        sheen: 0.45,
        sheenColor: new THREE.Color('#ffa26b'),
      }),
      hoodieDark: new THREE.MeshStandardMaterial({
        color: '#d43f04',
        roughness: 0.78,
      }),
      cord: new THREE.MeshStandardMaterial({
        color: '#1b1615',
        roughness: 0.75,
      }),
      pants: new THREE.MeshStandardMaterial({
        color: '#1b1716',
        roughness: 0.82,
      }),
      shoeWhite: new THREE.MeshStandardMaterial({
        color: '#f2eeea',
        roughness: 0.35,
      }),
      sclera: new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.12,
      }),
      pupil: new THREE.MeshStandardMaterial({
        color: '#18100d',
        roughness: 0.08,
      }),
      laptopBody: new THREE.MeshStandardMaterial({
        color: '#252122',
        roughness: 0.28,
        metalness: 0.78,
      }),
      laptopKeys: new THREE.MeshStandardMaterial({
        color: '#131011',
        roughness: 0.5,
      }),
      laptopScreen: new THREE.MeshStandardMaterial({
        map: laptopScreenTex,
        emissiveMap: laptopScreenTex,
        emissive: new THREE.Color('#ff7a29'),
        emissiveIntensity: 0.85,
        roughness: 0.2,
      }),
    };
  }, [laptopScreenTex]);

  React.useEffect(() => {
    return () => {
      chestTex.dispose();
      laptopScreenTex.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [chestTex, laptopScreenTex, materials]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;
    const scrollP = scrollProgressRef?.current ?? 0;

    if (rootRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.45) * 0.09;
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -0.12 + floatY - scrollP * 0.48,
        Math.min(1, delta * 5)
      );
      rootRef.current.position.z = THREE.MathUtils.lerp(
        rootRef.current.position.z,
        scrollP * -0.65,
        Math.min(1, delta * 5)
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        -0.12 + px * 0.18 + scrollP * 0.65,
        Math.min(1, delta * 4.5)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        py * -0.06 + scrollP * 0.22,
        Math.min(1, delta * 4.5)
      );
      const targetScale = 1.04 - scrollP * 0.14;
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, Math.min(1, delta * 5))
      );
    }

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        px * 0.28,
        Math.min(1, delta * 5.5)
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        py * -0.15,
        Math.min(1, delta * 5.5)
      );
    }

    // Pupils track cursor playfully
    if (leftPupilRef.current && rightPupilRef.current) {
      const targetPX = THREE.MathUtils.clamp(px * 0.035, -0.04, 0.04);
      const targetPY = THREE.MathUtils.clamp(py * 0.025, -0.03, 0.03);
      leftPupilRef.current.position.x = targetPX;
      leftPupilRef.current.position.y = targetPY;
      rightPupilRef.current.position.x = targetPX;
      rightPupilRef.current.position.y = targetPY;
    }

    // Natural blink
    if (!reducedMotion && leftEyeRef.current && rightEyeRef.current) {
      const blink = t % 3.9 > 3.74 ? 0.12 : 1;
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        blink,
        Math.min(1, delta * 24)
      );
      rightEyeRef.current.scale.y = leftEyeRef.current.scale.y;
    }

    // 3D Laptop directly follows & tilts with the mouse + deepens on scroll
    if (laptopRef.current) {
      const floatLaptop = reducedMotion ? 0 : Math.sin(t * 1.6 + 0.6) * 0.07;
      laptopRef.current.position.y = 0.16 + floatLaptop + py * 0.18 + scrollP * 0.3;
      laptopRef.current.position.x = 1.18 + px * 0.16 - scrollP * 0.22;
      laptopRef.current.position.z = 0.35 + scrollP * 0.45;
      laptopRef.current.rotation.y = THREE.MathUtils.lerp(
        laptopRef.current.rotation.y,
        -0.55 + px * 0.5 - scrollP * 0.65,
        Math.min(1, delta * 6.5)
      );
      laptopRef.current.rotation.x = THREE.MathUtils.lerp(
        laptopRef.current.rotation.x,
        0.18 - py * 0.35 + scrollP * 0.25,
        Math.min(1, delta * 6.5)
      );
      laptopRef.current.rotation.z = THREE.MathUtils.lerp(
        laptopRef.current.rotation.z,
        -0.1 + px * -0.14 + scrollP * 0.18,
        Math.min(1, delta * 6)
      );
    }

    if (!reducedMotion) {
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = 0.58 + Math.sin(t * 1.8) * 0.06;
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = -0.46 + Math.cos(t * 1.5) * 0.05;
      }
    }
  });

  return (
    <group ref={rootRef} position={[0.05, -0.12, 0]} scale={1.04}>
      {/* ==================== CURLY BEARDED HEAD ==================== */}
      <group ref={headRef} position={[0, 1.05, 0.04]}>
        {/* Rounded Face Base */}
        <mesh material={materials.skin} castShadow receiveShadow scale={[1, 1.02, 0.94]}>
          <sphereGeometry args={[0.52, 32, 32]} />
        </mesh>

        {/* Ears */}
        <mesh position={[-0.51, -0.02, -0.02]} material={materials.skin} scale={[0.42, 0.68, 0.42]}>
          <sphereGeometry args={[0.19, 16, 16]} />
        </mesh>
        <mesh position={[0.51, -0.02, -0.02]} material={materials.skin} scale={[0.42, 0.68, 0.42]}>
          <sphereGeometry args={[0.19, 16, 16]} />
        </mesh>

        {/* Big Cartoon Expressive Eyes */}
        <group ref={leftEyeRef} position={[-0.17, 0.09, 0.43]}>
          <mesh material={materials.sclera} scale={[1, 1.1, 0.72]}>
            <sphereGeometry args={[0.135, 22, 22]} />
          </mesh>
          <group ref={leftPupilRef} position={[0, 0, 0.078]}>
            <mesh material={materials.pupil} scale={[1, 1, 0.55]}>
              <sphereGeometry args={[0.062, 18, 18]} />
            </mesh>
            <mesh position={[0.022, 0.024, 0.032]} material={materials.sclera}>
              <sphereGeometry args={[0.018, 10, 10]} />
            </mesh>
          </group>
        </group>

        <group ref={rightEyeRef} position={[0.17, 0.09, 0.43]}>
          <mesh material={materials.sclera} scale={[1, 1.1, 0.72]}>
            <sphereGeometry args={[0.135, 22, 22]} />
          </mesh>
          <group ref={rightPupilRef} position={[0, 0, 0.078]}>
            <mesh material={materials.pupil} scale={[1, 1, 0.55]}>
              <sphereGeometry args={[0.062, 18, 18]} />
            </mesh>
            <mesh position={[0.022, 0.024, 0.032]} material={materials.sclera}>
              <sphereGeometry args={[0.018, 10, 10]} />
            </mesh>
          </group>
        </group>

        {/* Eyebrows */}
        <mesh position={[-0.17, 0.27, 0.43]} rotation={[0.05, -0.12, 0.14]} material={materials.hair}>
          <capsuleGeometry args={[0.028, 0.11, 8, 12]} />
        </mesh>
        <mesh position={[0.17, 0.27, 0.43]} rotation={[0.05, 0.12, -0.14]} material={materials.hair}>
          <capsuleGeometry args={[0.028, 0.11, 8, 12]} />
        </mesh>

        {/* Cute Rounded Nose */}
        <mesh position={[0, -0.03, 0.51]} material={materials.nose} scale={[1.15, 0.9, 0.9]}>
          <sphereGeometry args={[0.09, 18, 18]} />
        </mesh>

        {/* Thick Sculpted Beard Clusters */}
        {BEARD_PUFFS.map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} material={materials.hair} castShadow>
            <sphereGeometry args={[r, 18, 18]} />
          </mesh>
        ))}

        {/* Cheerful Open Smile inside Beard */}
        <mesh position={[0, -0.19, 0.47]} material={materials.sclera} scale={[1.35, 0.58, 0.45]}>
          <sphereGeometry args={[0.11, 18, 18]} />
        </mesh>

        {/* Fluffy Curly Hair Crown */}
        {CURL_CLUSTERS.map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} material={materials.hair} castShadow>
            <sphereGeometry args={[r, 18, 18]} />
          </mesh>
        ))}
      </group>

      {/* ==================== ORANGE HOODIE TORSO ==================== */}
      <group position={[0, 0.14, 0]}>
        <mesh position={[0, 0.42, 0]} material={materials.skin}>
          <cylinderGeometry args={[0.16, 0.18, 0.2, 20]} />
        </mesh>

        {/* Folded Hood Collar */}
        <mesh
          position={[0, 0.34, -0.06]}
          rotation={[1.35, 0, 0]}
          material={materials.hoodieDark}
          castShadow
        >
          <torusGeometry args={[0.28, 0.11, 16, 32, Math.PI * 1.4]} />
        </mesh>

        {/* Rounded Hoodie Body */}
        <RoundedBox
          args={[0.92, 0.88, 0.62]}
          radius={0.26}
          smoothness={6}
          material={materials.hoodie}
          castShadow
          receiveShadow
        />

        {/* Crisp White `</>` Chest Emblem (matches video mascot!) */}
        <mesh position={[0, 0.04, 0.32]}>
          <planeGeometry args={[0.42, 0.21]} />
          <meshBasicMaterial map={chestTex} transparent />
        </mesh>

        {/* Dark Hoodie Drawstrings */}
        <mesh position={[-0.1, 0.2, 0.31]} rotation={[0.06, 0, 0.08]} material={materials.cord}>
          <capsuleGeometry args={[0.016, 0.18, 6, 10]} />
        </mesh>
        <mesh position={[0.1, 0.2, 0.31]} rotation={[0.06, 0, -0.08]} material={materials.cord}>
          <capsuleGeometry args={[0.016, 0.18, 6, 10]} />
        </mesh>

        {/* Kangaroo Front Pocket */}
        <RoundedBox
          args={[0.56, 0.22, 0.12]}
          radius={0.07}
          smoothness={4}
          position={[0, -0.22, 0.28]}
          material={materials.hoodieDark}
          castShadow
        />
      </group>

      {/* ==================== ARMS & HELD TECH CARD ==================== */}
      {/* Viewer's Left Arm — Raised holding JS/Tech Card */}
      <group ref={leftArmRef} position={[-0.55, 0.32, 0.05]} rotation={[-0.4, 0.1, 0.58]}>
        <mesh position={[0, -0.16, 0]} material={materials.hoodie} castShadow>
          <capsuleGeometry args={[0.13, 0.26, 12, 16]} />
        </mesh>
        <group position={[0, -0.32, 0.05]} rotation={[-0.85, 0, 0.25]}>
          <mesh position={[0, -0.13, 0]} material={materials.hoodie} castShadow>
            <capsuleGeometry args={[0.115, 0.22, 12, 16]} />
          </mesh>
          <mesh position={[0, -0.3, 0.02]} material={materials.skin} castShadow>
            <sphereGeometry args={[0.115, 16, 16]} />
          </mesh>
          {/* Held Rounded Tech Badge */}
          <mesh position={[-0.08, -0.38, 0.08]} rotation={[0.35, 0.3, -0.2]}>
            <boxGeometry args={[0.32, 0.32, 0.05]} />
            <meshStandardMaterial map={handCardTex} roughness={0.25} metalness={0.2} />
          </mesh>
        </group>
      </group>

      {/* Viewer's Right Arm — Reaching dynamically toward the 3D Laptop */}
      <group ref={rightArmRef} position={[0.55, 0.32, 0.05]} rotation={[-0.45, -0.15, -0.46]}>
        <mesh position={[0, -0.16, 0]} material={materials.hoodie} castShadow>
          <capsuleGeometry args={[0.13, 0.26, 12, 16]} />
        </mesh>
        <group position={[0, -0.32, 0.05]} rotation={[-0.65, 0, -0.2]}>
          <mesh position={[0, -0.13, 0]} material={materials.hoodie} castShadow>
            <capsuleGeometry args={[0.115, 0.22, 12, 16]} />
          </mesh>
          <mesh position={[0, -0.3, 0.02]} material={materials.skin} castShadow>
            <sphereGeometry args={[0.115, 16, 16]} />
          </mesh>
        </group>
      </group>

      {/* ==================== LOWER BODY & SNEAKERS ==================== */}
      <group position={[0, -0.44, 0]}>
        <group position={[-0.2, -0.04, 0]} rotation={[0.14, 0, 0.05]}>
          <mesh material={materials.pants} castShadow>
            <capsuleGeometry args={[0.145, 0.32, 12, 16]} />
          </mesh>
          <RoundedBox
            args={[0.23, 0.14, 0.36]}
            radius={0.06}
            position={[0, -0.3, 0.07]}
            material={materials.shoeWhite}
            castShadow
          />
        </group>
        <group position={[0.2, -0.02, -0.04]} rotation={[-0.16, 0, -0.06]}>
          <mesh material={materials.pants} castShadow>
            <capsuleGeometry args={[0.145, 0.32, 12, 16]} />
          </mesh>
          <RoundedBox
            args={[0.23, 0.14, 0.36]}
            radius={0.06}
            position={[0, -0.3, 0.07]}
            material={materials.shoeWhite}
            castShadow
          />
        </group>
      </group>

      {/* ==================== 3D LAPTOP · FOLLOWS THE MOUSE ==================== */}
      <group ref={laptopRef} position={[1.18, 0.16, 0.35]} rotation={[0.18, -0.55, -0.1]} scale={0.74}>
        {/* Base / Keyboard Deck */}
        <RoundedBox
          args={[1.18, 0.06, 0.8]}
          radius={0.025}
          smoothness={4}
          material={materials.laptopBody}
          castShadow
        />
        <RoundedBox
          args={[1.0, 0.02, 0.45]}
          radius={0.01}
          position={[0, 0.032, -0.06]}
          material={materials.laptopKeys}
        />
        {/* Hinged Display Screen */}
        <group position={[0, 0.03, -0.38]} rotation={[-0.36, 0, 0]}>
          <RoundedBox
            args={[1.18, 0.76, 0.045]}
            radius={0.025}
            smoothness={4}
            position={[0, 0.38, 0]}
            material={materials.laptopBody}
            castShadow
          />
          <mesh position={[0, 0.38, 0.026]} material={materials.laptopScreen}>
            <planeGeometry args={[1.08, 0.66]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
