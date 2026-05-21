'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { Bible } from './Bible';
import { StainedGlassLight } from './StainedGlassLight';
import { ScriptureText } from './ScriptureText';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useResponsive';

/**
 * Orchestrator: composes Canvas + camera + lights + Bible + Scripture moments.
 * Mounted inside <PersistentCanvas> spanning all 7 homepage scenes (Phase 4a).
 *
 * Three scripture moments are spaced through the scroll:
 *  #1: TheWord scene       — John 1:1   — appears as cover finishes opening
 *  #2: TheMission scene    — Matt 28:19 — appears as Bible receded, sending Word out
 *  #3: TheInvitation scene — John 1:39  — appears as Bible returns to close
 */
const Canvas = dynamic(
  () => import('@react-three/fiber').then((m) => m.Canvas),
  { ssr: false, loading: () => null }
);

export function BibleScene() {
  const reduced = useReducedMotion();
  const mobile = useIsMobile();

  if (reduced) return null;

  const cameraPos: [number, number, number] = mobile ? [0, 0.2, 3.6] : [0, 0.3, 4.2];

  return (
    <Canvas
      camera={{ position: cameraPos, fov: 32 }}
      dpr={mobile ? 1 : [1, 1.75]}
      gl={{
        antialias: !mobile,
        powerPreference: 'high-performance',
        alpha: true,
        toneMapping: 1, // ACESFilmicToneMapping
      }}
      style={{ pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        <StainedGlassLight />
        <Bible />

        {/* Scripture #1 — TheWord scene (cover just opened) */}
        <ScriptureText
          text="In the beginning was the Word, and the Word was with God."
          reference="John 1:1"
          visibleRange={[0.30, 0.42]}
          position={[0.6, 0.4, 0.5]}
        />

        {/* Scripture #2 — TheMission scene (Bible receded; Word goes out) */}
        <ScriptureText
          text="Go therefore and make disciples of all nations."
          reference="Matthew 28:19"
          visibleRange={[0.72, 0.83]}
          position={[-0.2, 0.3, 0.6]}
        />

        {/* Scripture #3 — TheInvitation scene (Bible returning, cover about to close) */}
        <ScriptureText
          text="Come and see."
          reference="John 1:39"
          visibleRange={[0.86, 0.96]}
          position={[0, 0.6, 0.5]}
        />
      </Suspense>
    </Canvas>
  );
}
