"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import Keyboard from "@/components/3d/Keyboard";
import CameraRig from "@/components/3d/CameraRig";
import type { SectionId } from "@/data/keyboard";

function MechanicalSpider() {
  const { scene } = useGLTF("/models/mechanical_spider.glb");
  const ref = useRef<THREE.Group>(null);
  const cloned = useMemo(() => scene.clone(), [scene]);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime;
      ref.current.position.y = -0.05 + Math.sin(t * 1.4) * 0.015;
      ref.current.rotation.y = Math.sin(t * 0.25) * 0.5 + Math.PI * 0.6;
    }
  });

  return (
    <group ref={ref} position={[-1.3, -0.05, 0.75]} scale={0.055}>
      <primitive object={cloned} />
    </group>
  );
}
useGLTF.preload("/models/mechanical_spider.glb");

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 300;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = Math.random() * 4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return arr;
  }, []);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.008;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#22d3ee" size={0.015} transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}

export default function KeyboardScene({
  focusPos,
  onActivate,
}: {
  focusPos: THREE.Vector3 | null;
  onActivate: (section: SectionId, worldPos: THREE.Vector3) => void;
}) {
  return (
    <Canvas shadows camera={{ position: [0, 3.4, 2.6], fov: 40 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}>
        <color attach="background" args={["#07070c"]} />
        <fog attach="fog" args={["#07070c", 6, 16]} />

        <Environment files="/hdri/studio.hdr" background={false} environmentIntensity={0.55} />
        <ambientLight intensity={0.2} />
        <directionalLight
          position={[3, 4, 2]}
          intensity={0.8}
          color="#22d3ee"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-2, 1.5, -2]} intensity={0.5} color="#8b5cf6" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.13, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#0a0a12" roughness={0.9} metalness={0.1} />
        </mesh>

        <Particles />
        <MechanicalSpider />
        <Keyboard onActivate={onActivate} />

        <ContactShadows position={[0, -0.12, 0]} opacity={0.5} scale={8} blur={2} far={2} color="#22d3ee" />

        <CameraRig focusPos={focusPos} />
      </Suspense>
    </Canvas>
  );
}
