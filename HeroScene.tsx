"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Icosahedron, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function CoreShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.08;
      meshRef.current.rotation.y += delta * 0.12;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x -= delta * 0.05;
      wireRef.current.rotation.y -= delta * 0.09;
    }
  });

  return (
    <group>
      <Icosahedron ref={meshRef} args={[1.6, 1]}>
        <meshStandardMaterial
          color="#0d0e17"
          emissive="#22d3ee"
          emissiveIntensity={0.15}
          wireframe={false}
          flatShading
          roughness={0.3}
          metalness={0.6}
        />
      </Icosahedron>
      <Icosahedron ref={wireRef} args={[2.05, 1]}>
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.35} />
      </Icosahedron>
    </group>
  );
}

function StarField() {
  const ref = useRef<THREE.Points>(null);
  const positions = useRef<Float32Array>();

  if (!positions.current) {
    const count = 800;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    positions.current = arr;
  }

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.015;
    }
  });

  return (
    <Points ref={ref} positions={positions.current} stride={3}>
      <PointMaterial
        transparent
        color="#22d3ee"
        size={0.02}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0" data-cursor-hover>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={1.2} color="#22d3ee" />
          <pointLight position={[-5, -3, -5]} intensity={0.8} color="#8b5cf6" />
          <StarField />
          <CoreShape />
          <OrbitControls
            enableZoom
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.4}
            minDistance={3.5}
            maxDistance={9}
            enableDamping
            dampingFactor={0.08}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
