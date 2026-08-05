"use client";

import { useMemo, useRef, useState } from "react";
import { RoundedBox, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { keyboardRows, KEY_UNIT, KEY_GAP, type KeyDef, type SectionId } from "@/data/keyboard";

const KEY_HEIGHT = 0.14;
const KEY_DEPTH_TRAVEL = 0.035;

function Key({
  def,
  position,
  onActivate,
  registerRef,
}: {
  def: KeyDef;
  position: [number, number, number];
  onActivate: (section: SectionId, worldPos: THREE.Vector3) => void;
  registerRef?: (id: string, obj: THREE.Group) => void;
}) {
  const groupRef = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const targetY = useRef(0);

  useFrame(() => {
    if (!groupRef.current) return;
    targetY.current = pressed ? -KEY_DEPTH_TRAVEL : hovered ? 0.01 : 0;
    groupRef.current.position.y +=
      (position[1] + targetY.current - groupRef.current.position.y) * 0.35;
  });

  const width = def.width * KEY_UNIT - KEY_GAP;
  const depth = KEY_UNIT - KEY_GAP;
  const isSection = Boolean(def.section);
  const baseColor = def.accent ? "#12131f" : "#0d0e17";
  const emissive = def.accent ? "#22d3ee" : hovered ? "#8b5cf6" : "#000000";

  return (
    <group
      ref={(o) => {
        groupRef.current = o;
        if (o && def.section && registerRef) registerRef(def.section, o);
      }}
      position={position}
    >
      <RoundedBox
        args={[width, KEY_HEIGHT, depth]}
        radius={0.018}
        smoothness={4}
        castShadow
        receiveShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          if (isSection) setHovered(true);
          document.body.style.cursor = isSection ? "pointer" : "default";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = "default";
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
          if (!isSection) return;
          setPressed(true);
        }}
        onPointerUp={(e) => {
          e.stopPropagation();
          if (!isSection || !def.section || !groupRef.current) return;
          setPressed(false);
          const worldPos = new THREE.Vector3();
          groupRef.current.getWorldPosition(worldPos);
          onActivate(def.section, worldPos);
        }}
      >
        <meshStandardMaterial
          color={baseColor}
          emissive={emissive}
          emissiveIntensity={def.accent ? 0.35 : hovered ? 0.4 : 0}
          roughness={0.35}
          metalness={0.4}
        />
      </RoundedBox>
      {def.label && (
        <Text
          position={[0, KEY_HEIGHT / 2 + 0.001, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={Math.min(0.065, width * 0.32)}
          color={def.accent ? "#22d3ee" : "#8a8ca3"}
          anchorX="center"
          anchorY="middle"
          maxWidth={width * 0.9}
        >
          {def.label}
        </Text>
      )}
    </group>
  );
}

export default function Keyboard({
  onActivate,
  registerKeyRef,
}: {
  onActivate: (section: SectionId, worldPos: THREE.Vector3) => void;
  registerKeyRef?: (id: string, obj: THREE.Group) => void;
}) {
  const layout = useMemo(() => {
    const rows: { def: KeyDef; x: number; z: number }[] = [];
    let z = 0;
    for (const row of keyboardRows) {
      let x = 0;
      for (const def of row) {
        const w = def.width * KEY_UNIT;
        rows.push({ def, x: x + w / 2, z });
        x += w;
      }
      z += KEY_UNIT;
    }
    // center the whole board
    const totalWidth = Math.max(...keyboardRows.map((row) =>
      row.reduce((sum, k) => sum + k.width * KEY_UNIT, 0)
    ));
    const totalDepth = keyboardRows.length * KEY_UNIT;
    return rows.map((k) => ({
      ...k,
      x: k.x - totalWidth / 2,
      z: k.z - totalDepth / 2,
    }));
  }, []);

  return (
    <group>
      {/* base plate */}
      <RoundedBox
        args={[
          Math.max(...keyboardRows.map((row) => row.reduce((s, k) => s + k.width * KEY_UNIT, 0))) + 0.1,
          0.06,
          keyboardRows.length * KEY_UNIT + 0.1,
        ]}
        radius={0.02}
        position={[0, -0.06, 0]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial color="#08090f" roughness={0.5} metalness={0.6} />
      </RoundedBox>

      {layout.map((k, i) => (
        <Key
          key={i}
          def={k.def}
          position={[k.x, 0, k.z]}
          onActivate={onActivate}
          registerRef={registerKeyRef}
        />
      ))}
    </group>
  );
}
