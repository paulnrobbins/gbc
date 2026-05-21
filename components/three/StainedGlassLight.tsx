'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Three-point lighting setup evoking morning sun through stained glass:
 *  - Key:   warm gilt-tinted directional light from upper-left (the "sun through the window")
 *  - Fill:  cooler ambient bounce from upper-right (open sky bouncing back)
 *  - Rim:   warm point light from behind for separation and halo
 *
 * The key light slowly oscillates over ~12s to simulate the drift of natural light
 * across a sanctuary as the morning service progresses. Subtle — under 1° amplitude.
 */
export function StainedGlassLight() {
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const startTime = useRef(performance.now());

  useFrame(() => {
    if (!keyRef.current) return;
    const t = (performance.now() - startTime.current) / 1000;
    // Slow drift — 12-second period, ~0.15 unit amplitude in X
    keyRef.current.position.x = -2 + Math.sin(t * 0.52) * 0.15;
    keyRef.current.position.y = 3 + Math.cos(t * 0.31) * 0.08;
  });

  return (
    <>
      {/* Overall ambient — keep low so the directional does the lifting */}
      <ambientLight intensity={0.35} color="#FFF1D6" />

      {/* Key light — the stained-glass sun */}
      <directionalLight
        ref={keyRef}
        position={[-2, 3, 2.5]}
        intensity={1.6}
        color="#FFD89A"
        castShadow={false}
      />

      {/* Fill — cool sky bounce */}
      <directionalLight
        position={[2.5, 2, 1.5]}
        intensity={0.4}
        color="#C8DCEA"
      />

      {/* Rim — warm halo from behind for separation */}
      <pointLight
        position={[0, 0.5, -3]}
        intensity={0.8}
        color="#C8964A"
        distance={8}
        decay={1.5}
      />
    </>
  );
}
