'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollScope } from '@/lib/scrollContext';

/**
 * The 3D Bible — anchor of the entire homepage.
 *
 * EXTENDED CHOREOGRAPHY (Phase 4a — full 7-scene scroll):
 *
 *   Scene 1 (Hero):           progress 0.00 → 0.13  → Closed, breathing at rest
 *   Scene 2 (Welcome):        progress 0.13 → 0.27  → Cover opens to 160°
 *   Scene 3 (TheWord):        progress 0.27 → 0.42  → Open, scripture #1 emerges
 *   Scene 4 (TheFamily):      progress 0.42 → 0.57  → Recedes (scale↓, shift right)
 *   Scene 5 (TheWeek):        progress 0.57 → 0.71  → Stays receded
 *   Scene 6 (TheMission):     progress 0.71 → 0.85  → Returning, scripture #2 emerges
 *   Scene 7 (TheInvitation):  progress 0.85 → 1.00  → Center, cover closes
 *
 * The recede phase honors the 80/20 rule from the system doc: when photos and
 * events demand attention, the Bible quiets down. It returns for the final
 * beat (the invitation) and closes — the natural close of a service.
 */

const leatherColor = new THREE.Color('#3D2817');
const pagesColor = new THREE.Color('#F0E6CC');
const giltColor = new THREE.Color('#C8964A');
const ribbonColor = new THREE.Color('#8B2C1F');
const spineEmbossColor = new THREE.Color('#5A3F22');
const endpaperColor = new THREE.Color('#E8DCC2');

const W = 1.4, H = 2.0, COVER_T = 0.06, PAGES_T = 0.32, SPINE_W = 0.14;

export function Bible() {
  const scroll = useScrollScope();
  const groupRef = useRef<THREE.Group>(null);
  const frontCoverRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);
  const breathTime = useRef(0);

  const ribbonGeometry = useMemo(
    () => new THREE.PlaneGeometry(0.12, 1.4, 1, 8),
    []
  );

  useFrame((_state, delta) => {
    breathTime.current += delta;
    const t = breathTime.current;
    const p = scroll?.progressRef.current ?? 0;

    if (!groupRef.current || !frontCoverRef.current) return;

    // ─── Scene 1: ambient breath (fades out after Hero) ────────
    const breathFactor = Math.max(0, 1 - p / 0.13);

    // ─── Scene 2: cover opens ──────────────────────────────────
    const openProgress = smoothstep(0.13, 0.27, p);

    // ─── Scenes 4-5: recede (scale down, shift right offstage) ─
    const recedeIn = smoothstep(0.42, 0.57, p);
    const recedeOut = smoothstep(0.71, 0.85, p);
    const recedeAmount = Math.max(0, recedeIn - recedeOut);
    // recedeAmount ramps up across 0.42-0.57, holds at 1.0 through 0.57-0.71, ramps down 0.71-0.85

    // ─── Scene 7: cover closes ─────────────────────────────────
    const closeProgress = smoothstep(0.85, 1.0, p);

    // ─── Scroll tilt (locked in during scene 2) ────────────────
    const tiltProgress = smoothstep(0, 0.27, p);

    // ─── Apply all transforms ──────────────────────────────────
    // Position: breathing in Y at rest, slight forward push during tilt, shift right when receded
    const breathY = Math.sin(t * 0.6) * 0.03 * breathFactor;
    const recedeX = recedeAmount * 0.55;
    const recedeY = recedeAmount * -0.15;
    groupRef.current.position.set(
      recedeX,
      -0.2 + breathY + recedeY,
      tiltProgress * 0.15
    );

    // Rotation: forward tilt + breathing roll at rest
    groupRef.current.rotation.x = -0.08 - tiltProgress * 0.18;
    groupRef.current.rotation.z = Math.sin(t * 0.4) * 0.008 * breathFactor;

    // Scale: shrinks when receded (0.4) and during close (subtle 0.95)
    const scale = 1 - recedeAmount * 0.55 - closeProgress * 0.03;
    groupRef.current.scale.setScalar(scale);

    // Cover rotation: opens during scene 2, holds open, closes during scene 7
    const openAngle = openProgress * Math.PI * (160 / 180);
    const closeFactor = 1 - closeProgress;
    frontCoverRef.current.rotation.y = openAngle * closeFactor;

    // Ribbon sway (only at rest)
    if (ribbonRef.current) {
      ribbonRef.current.rotation.z = Math.sin(t * 0.8) * 0.04 * breathFactor;
    }
  });

  return (
    <group ref={groupRef} rotation={[-0.08, -0.18, 0]} position={[0, -0.2, 0]}>
      {/* BACK COVER */}
      <RoundedBox
        args={[W, H, COVER_T]}
        radius={0.025}
        smoothness={4}
        position={[0, 0, -PAGES_T / 2 - COVER_T / 2]}
      >
        <meshStandardMaterial color={leatherColor} roughness={0.85} metalness={0.05} />
      </RoundedBox>

      {/* PAGE BLOCK */}
      <RoundedBox
        args={[W - 0.04, H - 0.04, PAGES_T]}
        radius={0.01}
        smoothness={2}
      >
        <meshStandardMaterial color={pagesColor} roughness={1.0} metalness={0.0} />
      </RoundedBox>

      {/* GILT EDGES */}
      <mesh position={[0, (H - 0.04) / 2 + 0.001, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[W - 0.04, PAGES_T]} />
        <meshStandardMaterial color={giltColor} roughness={0.3} metalness={0.65} />
      </mesh>
      <mesh position={[0, -(H - 0.04) / 2 - 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[W - 0.04, PAGES_T]} />
        <meshStandardMaterial color={giltColor} roughness={0.3} metalness={0.65} />
      </mesh>
      <mesh position={[(W - 0.04) / 2 + 0.001, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[PAGES_T, H - 0.04]} />
        <meshStandardMaterial color={giltColor} roughness={0.3} metalness={0.65} />
      </mesh>

      {/* SPINE */}
      <RoundedBox
        args={[SPINE_W, H, PAGES_T + COVER_T * 2]}
        radius={0.04}
        smoothness={4}
        position={[-W / 2 - SPINE_W / 2 + 0.04, 0, 0]}
      >
        <meshStandardMaterial color={leatherColor} roughness={0.9} metalness={0.05} />
      </RoundedBox>

      {/* Spine emboss bands */}
      {[0.6, -0.6].map((y, i) => (
        <mesh
          key={i}
          position={[-W / 2 - SPINE_W / 2 + 0.04, y, (PAGES_T + COVER_T * 2) / 2 + 0.001]}
        >
          <planeGeometry args={[SPINE_W - 0.02, 0.012]} />
          <meshStandardMaterial color={spineEmbossColor} roughness={1.0} />
        </mesh>
      ))}

      {/* FRONT COVER (animated) */}
      <group ref={frontCoverRef} position={[-W / 2, 0, PAGES_T / 2 + COVER_T / 2]}>
        <RoundedBox
          args={[W, H, COVER_T]}
          radius={0.025}
          smoothness={4}
          position={[W / 2, 0, 0]}
        >
          <meshStandardMaterial color={leatherColor} roughness={0.85} metalness={0.05} />
        </RoundedBox>

        {/* Embossed cross on outside face */}
        <group position={[W / 2, 0, COVER_T / 2 + 0.001]}>
          <mesh>
            <planeGeometry args={[0.08, 0.4]} />
            <meshStandardMaterial color={giltColor} roughness={0.4} metalness={0.55} />
          </mesh>
          <mesh position={[0, 0.06, 0]}>
            <planeGeometry args={[0.22, 0.06]} />
            <meshStandardMaterial color={giltColor} roughness={0.4} metalness={0.55} />
          </mesh>
        </group>

        {/* Inside endpaper with title — rotated π around Y so it reads right when cover flips */}
        <group position={[W / 2, 0, -COVER_T / 2 - 0.0005]} rotation={[0, Math.PI, 0]}>
          <mesh>
            <planeGeometry args={[W - 0.05, H - 0.05]} />
            <meshStandardMaterial color={endpaperColor} roughness={1.0} />
          </mesh>
          <Text
            position={[0, 0.3, 0.001]}
            fontSize={0.09}
            color="#3D2817"
            maxWidth={W - 0.2}
            textAlign="center"
            anchorX="center"
            anchorY="middle"
          >
            The Holy Bible
          </Text>
          <Text
            position={[0, 0.16, 0.001]}
            fontSize={0.035}
            color="#5A4F46"
            letterSpacing={0.15}
            maxWidth={W - 0.2}
            textAlign="center"
            anchorX="center"
            anchorY="middle"
          >
            OLD AND NEW TESTAMENTS
          </Text>
        </group>
      </group>

      {/* BOOKMARK RIBBON */}
      <mesh
        ref={ribbonRef}
        geometry={ribbonGeometry}
        position={[-0.2, -H / 2 - 0.5, COVER_T + 0.01]}
      >
        <meshStandardMaterial
          color={ribbonColor}
          roughness={0.7}
          metalness={0.0}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
