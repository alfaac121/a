'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { VRM, VRMLoaderPlugin } from '@pixiv/three-vrm';
import * as THREE from 'three';
import { useStore } from '@/lib/store/useStore';

export function LoaderVRM() {
  const group = useRef<THREE.Group>(null);
  const vrm = useRef<VRM | null>(null);
  const { scene } = useThree();
  const { isSpeaking, currentEmotion } = useStore();

  useEffect(() => {
    // VRM model URL - Free model from public sources
    const vrmUrl = 'https://cdn.jsdelivr.net/npm/@pixiv/three-vrm@latest/examples/models/Alicia_Solid.vrm';

    const loader = new THREE.GLTFLoader();
    let pluginInstance: VRMLoaderPlugin | null = null;

    loader.register((parser) => {
      pluginInstance = new VRMLoaderPlugin(parser);
      return pluginInstance;
    });

    loader.load(
      vrmUrl,
      (gltf) => {
        if (pluginInstance) {
          vrm.current = pluginInstance.vrm;
          
          if (vrm.current && group.current) {
            group.current.add(vrm.current.scene);
            vrm.current.scene.scale.set(1.2, 1.2, 1.2);
          }
        }
      },
      (progress) => {
        console.log(`Loading VRM: ${Math.round((progress.loaded / progress.total) * 100)}%`);
      },
      (error) => {
        console.error('Error loading VRM:', error);
      }
    );

    return () => {
      if (vrm.current && group.current) {
        group.current.remove(vrm.current.scene);
      }
    };
  }, []);

  useFrame((_, delta) => {
    if (vrm.current) {
      vrm.current.update(delta);
    }
  });

  return <group ref={group} />;
}
