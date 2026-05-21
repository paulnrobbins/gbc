'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollScope } from '@/lib/scrollContext';

interface ScriptureTextProps {
  /** The verse to display. */
  text: string;
  /** Optional reference shown smaller beneath the verse. */
  reference?: string;
  /** Progress window during which the text is visible (e.g. [0.55, 0.95]). */
  visibleRange: [number, number];
  /** Base position; text rises from here. */
  position?: [number, number, number];
}

/**
 * Scripture text rendered in 3D space — rises off the open Bible, hovers,
 * dissolves. Opacity and Y-position lerp with scroll progress through visibleRange.
 *
 * Uses drei's Text (signed-distance-field rendering — sharp at any scale).
 * No `font:` prop is set, so drei uses its default. Phase 5 swaps in
 * CormorantGaramond-Italic.ttf for the editorial italic treatment.
 */
export function ScriptureText({
  text,
  reference,
  visibleRange,
  position = [0.4, 0.2, 0.3],
}: ScriptureTextProps) {
  const scroll = useScrollScope();
  const verseRef = useRef<THREE.Mesh>(null);
  const refRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = scroll?.progressRef.current ?? 0;
    const [start, end] = visibleRange;

    let opacity = 0;
    let rise = 0;
    if (p >= start && p <= end) {
      const local = (p - start) / (end - start);
      if (local < 0.25) {
        opacity = local / 0.25;
      } else if (local > 0.75) {
        opacity = (1 - local) / 0.25;
      } else {
        opacity = 1;
      }
      rise = local * 0.3;
    }

    if (groupRef.current) {
      groupRef.current.position.set(
        position[0],
        position[1] + rise,
        position[2]
      );
    }

    [verseRef.current, refRef.current].forEach((mesh) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      if (mat) {
        mat.opacity = opacity;
        mat.transparent = true;
        mat.depthWrite = false;
      }
    });
  });

  return (
    <group ref={groupRef} position={position}>
      <Text
        ref={verseRef as any}
        fontSize={0.13}
        color="#1A1410"
        maxWidth={1.8}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        material-transparent
        material-opacity={0}
      >
        {`\u201C${text}\u201D`}
      </Text>
      {reference && (
        <Text
          ref={refRef as any}
          position={[0, -0.18, 0]}
          fontSize={0.045}
          color="#C8964A"
          letterSpacing={0.18}
          anchorX="center"
          anchorY="middle"
          material-transparent
          material-opacity={0}
        >
          {reference.toUpperCase()}
        </Text>
      )}
    </group>
  );
}
