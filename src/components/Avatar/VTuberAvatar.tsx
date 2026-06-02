'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/lib/store/useStore';
import { THEME_COLORS } from '@/lib/utils/constants';
import type { Emotion } from '@/types';

const FACIAL_FEATURES: Record<Emotion, {
  mouthScale: [number, number];
  eyeScale: [number, number];
  eyebrowPos: number;
  blush: boolean;
  color: string;
}> = {
  neutral: { mouthScale: [1, 1], eyeScale: [1, 1], eyebrowPos: 0, blush: false, color: '#f0a0c0' },
  happy: { mouthScale: [1.3, 0.8], eyeScale: [0.9, 1.1], eyebrowPos: 0.1, blush: false, color: '#f0a0c0' },
  sad: { mouthScale: [0.9, 0.7], eyeScale: [1, 0.85], eyebrowPos: -0.15, blush: false, color: '#b0c0e0' },
  blush: { mouthScale: [1.1, 0.9], eyeScale: [0.95, 1], eyebrowPos: 0.05, blush: true, color: '#ff6b8a' },
  surprised: { mouthScale: [0.8, 1.4], eyeScale: [1.15, 1.2], eyebrowPos: 0.2, blush: false, color: '#f0e0a0' },
  thoughtful: { mouthScale: [0.85, 0.85], eyeScale: [0.95, 0.9], eyebrowPos: -0.05, blush: false, color: '#c0b0e0' },
  inLove: { mouthScale: [1.2, 0.75], eyeScale: [0.85, 1.15], eyebrowPos: 0.15, blush: true, color: '#ff4080' },
};

function Face({ emotion, isSpeaking, color, mousePos }: {
  emotion: Emotion;
  isSpeaking: boolean;
  color: string;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const mouthRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const blinkRef = useRef(0);
  const breathRef = useRef(0);

  const features = FACIAL_FEATURES[emotion] ?? FACIAL_FEATURES.neutral;

  useFrame((_, delta) => {
    timeRef.current += delta;
    blinkRef.current += delta;
    breathRef.current += delta;

    if (!headRef.current) return;
    const targetX = mousePos.current.x * 0.3;
    const targetY = mousePos.current.y * 0.2;
    headRef.current.rotation.x += (targetY - headRef.current.rotation.x) * 0.05;
    headRef.current.rotation.y += (targetX - headRef.current.rotation.y) * 0.05;
    headRef.current.position.y = Math.sin(breathRef.current * 1.5) * 0.03;

    if (mouthRef.current && isSpeaking) {
      const scale = 1 + Math.sin(timeRef.current * 15) * 0.3;
      mouthRef.current.scale.y = scale;
    } else if (mouthRef.current) {
      mouthRef.current.scale.y += (features.mouthScale[1] - mouthRef.current.scale.y) * 0.1;
      mouthRef.current.scale.x += (features.mouthScale[0] - mouthRef.current.scale.x) * 0.1;
    }

    if (blinkRef.current > 4) {
      blinkRef.current = 0;
      if (leftEyeRef.current) leftEyeRef.current.scale.y = 0.1;
      if (rightEyeRef.current) rightEyeRef.current.scale.y = 0.1;
      setTimeout(() => {
        if (leftEyeRef.current) leftEyeRef.current.scale.y = 1;
        if (rightEyeRef.current) rightEyeRef.current.scale.y = 1;
      }, 100);
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={headRef}>
        {/* Head */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#ffe4d6"
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 0.5, -0.6]}>
          <sphereGeometry args={[1.15, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial
            color={color}
            roughness={0.8}
            metalness={0.2}
          />
        </mesh>

        {/* Hair sides */}
        <mesh position={[-0.7, -0.1, -0.2]} rotation={[0, 0.2, 0.3]}>
          <cylinderGeometry args={[0.15, 0.3, 0.8, 8]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
        <mesh position={[0.7, -0.1, -0.2]} rotation={[0, -0.2, -0.3]}>
          <cylinderGeometry args={[0.15, 0.3, 0.8, 8]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>

        {/* Eyes */}
        <group ref={leftEyeRef} position={[-0.35, 0.15, -0.9]}>
          <mesh>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>
          <mesh position={[0, 0, -0.05]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#2a1a3a" />
          </mesh>
          <mesh position={[0.03, 0.05, -0.08]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="white" />
          </mesh>
        </group>

        <group ref={rightEyeRef} position={[0.35, 0.15, -0.9]}>
          <mesh>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>
          <mesh position={[0, 0, -0.05]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#2a1a3a" />
          </mesh>
          <mesh position={[0.03, 0.05, -0.08]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="white" />
          </mesh>
        </group>

        {/* Eyebrows */}
        <mesh
          position={[-0.35, 0.4, -0.85]}
          rotation={[0.1 + features.eyebrowPos, 0, 0.1]}
        >
          <boxGeometry args={[0.25, 0.04, 0.04]} />
          <meshStandardMaterial color="#5a3a2a" />
        </mesh>
        <mesh
          position={[0.35, 0.4, -0.85]}
          rotation={[0.1 + features.eyebrowPos, 0, -0.1]}
        >
          <boxGeometry args={[0.25, 0.04, 0.04]} />
          <meshStandardMaterial color="#5a3a2a" />
        </mesh>

        {/* Mouth */}
        <mesh
          ref={mouthRef}
          position={[0, -0.2, -0.92]}
          scale={[features.mouthScale[0], features.mouthScale[1], 1]}
        >
          <sphereGeometry args={[0.12, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#c07070" />
        </mesh>

        {/* Blush */}
        {features.blush && (
          <>
            <mesh position={[-0.45, -0.05, -0.8]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial
                color="#ff6b8a"
                transparent
                opacity={0.4}
              />
            </mesh>
            <mesh position={[0.45, -0.05, -0.8]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial
                color="#ff6b8a"
                transparent
                opacity={0.4}
              />
            </mesh>
          </>
        )}

        {/* Hair bangs */}
        <mesh position={[0, 0.45, -0.95]}>
          <boxGeometry args={[0.8, 0.08, 0.15]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
        <mesh position={[-0.3, 0.4, -0.98]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.15, 0.3, 0.1]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
        <mesh position={[0.3, 0.4, -0.98]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.15, 0.3, 0.1]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

function AvatarLights({ color }: { color: string }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <directionalLight position={[-3, 2, 2]} intensity={0.3} />
      <pointLight position={[0, 2, 3]} intensity={0.5} color={color} />
      <pointLight position={[2, -1, 2]} intensity={0.3} color="#ff6b8a" />
      <spotLight position={[0, 3, 2]} angle={0.3} penumbra={1} intensity={0.4} color={color} />
    </>
  );
}

function AvatarScene() {
  const { currentEmotion: emotion, isSpeaking, theme } = useStore();
  const accentColor = THEME_COLORS[theme] ?? THEME_COLORS.cyberpunk;
  const mousePos = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e: any) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    mousePos.current = { x, y };
  };

  return (
    <div
      className="w-full h-full"
      onPointerMove={handlePointerMove}
      style={{ touchAction: 'none' }}
    >
      <Canvas
        camera={{ position: [0, 0.3, 3.5], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <AvatarLights color={accentColor} />
        <Face emotion={emotion} isSpeaking={isSpeaking} color={accentColor} mousePos={mousePos} />
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.4}
          scale={4}
          blur={2}
          far={2}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}

export function VTuberAvatar() {
  return <AvatarScene />;
}
