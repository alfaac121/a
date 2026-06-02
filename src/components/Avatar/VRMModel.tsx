'use client';

import { useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { useStore } from '@/lib/store/useStore';
import { THEME_COLORS } from '@/lib/utils/constants';
import { LoaderVRM } from './LoaderVRM';

const EMOTION_BLEND: Record<Emotion, {
  mouthOpen: number;
  eyeOpen: number;
  browUp: number;
  browDown: number;
  cheek: number;
  color: string;
}> = {
  neutral: { mouthOpen: 0, eyeOpen: 1, browUp: 0, browDown: 0, cheek: 0, color: '#f0a0c0' },
  happy: { mouthOpen: 0.3, eyeOpen: 1.1, browUp: 0.5, browDown: 0, cheek: 0.2, color: '#f0a0c0' },
  sad: { mouthOpen: 0.1, eyeOpen: 0.7, browUp: 0, browDown: 0.6, cheek: 0, color: '#b0c0e0' },
  blush: { mouthOpen: 0.1, eyeOpen: 0.9, browUp: 0.2, browDown: 0.1, cheek: 0.8, color: '#ff6b8a' },
  surprised: { mouthOpen: 0.8, eyeOpen: 1.3, browUp: 0.9, browDown: 0, cheek: 0, color: '#f0e0a0' },
  thoughtful: { mouthOpen: 0, eyeOpen: 0.8, browUp: 0, browDown: 0.3, cheek: 0, color: '#c0b0e0' },
  inLove: { mouthOpen: 0.2, eyeOpen: 1.2, browUp: 0.4, browDown: 0, cheek: 0.7, color: '#ff4080' },
};

function AvatarBody({ emotion, isSpeaking, mousePos }: {
  emotion: Emotion;
  isSpeaking: boolean;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const mouthRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const leftBrowRef = useRef<THREE.Mesh>(null);
  const rightBrowRef = useRef<THREE.Mesh>(null);
  const leftCheekRef = useRef<THREE.Mesh>(null);
  const rightCheekRef = useRef<THREE.Mesh>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const blinkRef = useRef(0);
  const breathRef = useRef(0);
  const speakRef = useRef(0);

  const blink = useCallback(() => {
    blinkRef.current = 0;
    if (leftEyeRef.current) leftEyeRef.current.scale.y = 0.05;
    if (rightEyeRef.current) rightEyeRef.current.scale.y = 0.05;
    setTimeout(() => {
      if (leftEyeRef.current) leftEyeRef.current.scale.y = 1;
      if (rightEyeRef.current) rightEyeRef.current.scale.y = 1;
    }, 120);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isSpeaking) blink();
    }, 3000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, [isSpeaking, blink]);

  const targetBlend = useMemo(() => EMOTION_BLEND[emotion] ?? EMOTION_BLEND.neutral, [emotion]);
  const currentBlend = useRef({ ...EMOTION_BLEND.neutral });

  useFrame((_, delta) => {
    timeRef.current += delta;
    breathRef.current += delta;
    speakRef.current += delta;

    const smooth = (current: number, target: number) => current + (target - current) * 0.08;
    currentBlend.current.mouthOpen = smooth(currentBlend.current.mouthOpen, targetBlend.mouthOpen);
    currentBlend.current.eyeOpen = smooth(currentBlend.current.eyeOpen, targetBlend.eyeOpen);
    currentBlend.current.browUp = smooth(currentBlend.current.browUp, targetBlend.browUp);
    currentBlend.current.browDown = smooth(currentBlend.current.browDown, targetBlend.browDown);
    currentBlend.current.cheek = smooth(currentBlend.current.cheek, targetBlend.cheek);

    if (!headRef.current) return;
    const tX = mousePos.current.x * 0.3;
    const tY = mousePos.current.y * 0.2;
    headRef.current.rotation.x += (tY - headRef.current.rotation.x) * 0.04;
    headRef.current.rotation.y += (tX - headRef.current.rotation.y) * 0.04;
    headRef.current.position.y = Math.sin(breathRef.current * 1.2) * 0.02;

    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(breathRef.current * 1.2) * 0.015;
      bodyRef.current.rotation.z = Math.sin(timeRef.current * 0.5) * 0.01;
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(timeRef.current * 0.3) * 0.05;
      groupRef.current.position.y = Math.sin(timeRef.current * 0.4) * 0.005;
    }

    if (mouthRef.current) {
      const speakAmount = isSpeaking ? Math.sin(speakRef.current * 18) * 0.5 + 0.5 : 0;
      const mouthY = Math.max(currentBlend.current.mouthOpen, speakAmount * 0.4);
      mouthRef.current.scale.y = 1 + mouthY;
      mouthRef.current.position.y = -0.22 - mouthY * 0.04;
    }

    if (leftBrowRef.current) {
      leftBrowRef.current.position.y = 0.42 + currentBlend.current.browUp * 0.08 - currentBlend.current.browDown * 0.08;
      leftBrowRef.current.rotation.z = -0.1 - currentBlend.current.browDown * 0.2;
    }
    if (rightBrowRef.current) {
      rightBrowRef.current.position.y = 0.42 + currentBlend.current.browUp * 0.08 - currentBlend.current.browDown * 0.08;
      rightBrowRef.current.rotation.z = 0.1 + currentBlend.current.browDown * 0.2;
    }

    if (leftCheekRef.current) {
      const mat = leftCheekRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = currentBlend.current.cheek * 0.5;
    }
    if (rightCheekRef.current) {
      const mat = rightCheekRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = currentBlend.current.cheek * 0.5;
    }
  });

  return (
    <group ref={groupRef} scale={[1.3, 1.3, 1.3]}>
      {/* Body */}
      <mesh ref={bodyRef} position={[0, -0.8, 0]}>
        <capsuleGeometry args={[0.5, 0.6, 8, 16]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* Neck */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.2, 12]} />
        <meshStandardMaterial color="#ffe4d6" roughness={0.5} />
      </mesh>

      <group ref={headRef}>
        {/* Head */}
        <mesh position={[0, 0.15, 0]}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshStandardMaterial color="#ffe4d6" roughness={0.3} metalness={0.05} />
        </mesh>

        {/* Hair base */}
        <mesh position={[0, 0.55, -0.5]}>
          <sphereGeometry args={[1.05, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
          <meshStandardMaterial color="#ff1493" roughness={0.6} metalness={0.4} emissive="#ff69b4" emissiveIntensity={0.3} />
        </mesh>

        {/* Side hair */}
        {[-0.65, 0.65].map((x, i) => (
          <mesh key={i} position={[x, -0.05, -0.15]} rotation={[0, i === 0 ? 0.2 : -0.2, i === 0 ? 0.3 : -0.3]}>
            <cylinderGeometry args={[0.12, 0.28, 0.7, 8]} />
            <meshStandardMaterial color="#ff1493" roughness={0.6} metalness={0.4} emissive="#ff69b4" emissiveIntensity={0.2} />
          </mesh>
        ))}

        {/* Hair bangs */}
        <mesh position={[0, 0.42, -0.88]}>
          <boxGeometry args={[0.75, 0.06, 0.12]} />
          <meshStandardMaterial color="#ff1493" roughness={0.6} metalness={0.4} />
        </mesh>
        <mesh position={[-0.25, 0.38, -0.92]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.12, 0.25, 0.08]} />
          <meshStandardMaterial color="#ff1493" roughness={0.6} metalness={0.4} />
        </mesh>
        <mesh position={[0.25, 0.38, -0.92]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.12, 0.25, 0.08]} />
          <meshStandardMaterial color="#ff1493" roughness={0.6} metalness={0.4} />
        </mesh>

        {/* Eyes */}
        <mesh ref={leftEyeRef} position={[-0.3, 0.15, -0.82]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[-0.3, 0.15, -0.78]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#2a1a3a" />
        </mesh>
        <mesh position={[-0.28, 0.18, -0.76]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>

        <mesh ref={rightEyeRef} position={[0.3, 0.15, -0.82]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[0.3, 0.15, -0.78]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#2a1a3a" />
        </mesh>
        <mesh position={[0.32, 0.18, -0.76]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>

        {/* Eye outlines */}
        {[-0.3, 0.3].map((x, i) => (
          <mesh key={`outline-${i}`} position={[x, 0.15, -0.84]}>
            <ringGeometry args={[0.16, 0.18, 24]} />
            <meshStandardMaterial color="#2a1a3a" side={THREE.DoubleSide} />
          </mesh>
        ))}

        {/* Eyebrows */}
        <mesh ref={leftBrowRef} position={[-0.3, 0.4, -0.8]}>
          <boxGeometry args={[0.22, 0.035, 0.035]} />
          <meshStandardMaterial color="#5a3a2a" />
        </mesh>
        <mesh ref={rightBrowRef} position={[0.3, 0.4, -0.8]}>
          <boxGeometry args={[0.22, 0.035, 0.035]} />
          <meshStandardMaterial color="#5a3a2a" />
        </mesh>

        {/* Mouth */}
        <mesh ref={mouthRef} position={[0, -0.2, -0.85]}>
          <sphereGeometry args={[0.1, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#c07070" side={THREE.DoubleSide} />
        </mesh>

        {/* Lower lip */}
        <mesh position={[0, -0.24, -0.84]}>
          <sphereGeometry args={[0.08, 8, 8, 0, Math.PI * 2, 0, Math.PI * 0.3]} />
          <meshStandardMaterial color="#e08080" side={THREE.DoubleSide} />
        </mesh>

        {/* Blush */}
        <mesh ref={leftCheekRef} position={[-0.42, 0.0, -0.78]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#ff6b8a" transparent opacity={0} />
        </mesh>
        <mesh ref={rightCheekRef} position={[0.42, 0.0, -0.78]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#ff6b8a" transparent opacity={0} />
        </mesh>

        {/* Nose */}
        <mesh position={[0, 0.05, -0.87]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#f0c8b8" />
        </mesh>

        {/* Hair highlights */}
        <mesh position={[-0.3, 0.55, -0.6]} rotation={[0.3, 0.1, 0.1]}>
          <boxGeometry args={[0.4, 0.02, 0.08]} />
          <meshStandardMaterial color="white" transparent opacity={0.15} roughness={0.2} metalness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

function SceneLights({ accentColor }: { accentColor: string }) {
  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[4, 5, 4]} intensity={1.2} />
      <directionalLight position={[-3, 2, 3]} intensity={0.6} />
      <pointLight position={[0, 2, 3]} intensity={0.8} color={accentColor} />
      <pointLight position={[2, -0.5, 2]} intensity={0.4} color="#ff6b8a" />
      <spotLight position={[0, 3, 1]} angle={0.25} penumbra={1} intensity={0.6} color={accentColor} />
    </>
  );
}

function CameraController() {
  const { camera } = useThree();
  useMemo(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(0, 0.2, 3.2);
    if (cam.fov !== undefined) cam.fov = 28;
    cam.updateProjectionMatrix();
  }, [camera]);
  return null;
}

function VRMScene() {
  const { currentEmotion: emotion, isSpeaking, theme } = useStore();
  const accentColor = THEME_COLORS[theme] ?? THEME_COLORS.cyberpunk;
  const mousePosRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    mousePosRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    };
  }, []);

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      onPointerMove={handlePointerMove}
      style={{ touchAction: 'none', background: 'linear-gradient(135deg, #1a0033 0%, #0a0a0f 100%)' }}
    >
      <Canvas 
        camera={{ position: [0, 0, 2.2], fov: 60 }} 
        style={{ width: '100%', height: '100%' }}
        gl={{ antialias: true, alpha: false, precision: 'highp' }}
      >
        {/* Lighting setup */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[8, 8, 5]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-5, 3, -5]} intensity={0.8} color="#ff69b4" />
        <pointLight position={[0, 1, 2]} intensity={1.2} color={accentColor} />
        
        {/* Background gradient light */}
        <hemisphereLight intensity={0.6} skyColor="#ff1493" groundColor="#000033" />
        
        <AvatarBody emotion={emotion} isSpeaking={isSpeaking} mousePos={mousePosRef} />
      </Canvas>
    </div>
  );
}

export function VRMModel() {
  return <VRMScene />;
}
