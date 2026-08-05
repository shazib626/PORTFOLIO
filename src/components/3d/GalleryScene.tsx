"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Html,
  Float,
  ContactShadows,
  Environment,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { projects, type Project } from "@/data/content";

// ── Floor grid ──────────────────────────────────────────
function Floor() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#0a0a12" roughness={0.9} metalness={0.1} />
      </mesh>
      <gridHelper args={[40, 40, "#22d3ee", "#1a1c2a"]} position={[0, -1.19, 0]} />
    </group>
  );
}

// ── Central pedestal / table ────────────────────────────
function Pedestal() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.04;
  });
  return (
    <group>
      <mesh position={[0, -0.75, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.4, 2.7, 0.5, 6]} />
        <meshStandardMaterial color="#12131f" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh ref={ref} position={[0, -0.48, 0]}>
        <cylinderGeometry args={[2.42, 2.42, 0.04, 6]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

// ── One project panel on the table ──────────────────────
function ProjectPanel({
  project,
  index,
  total,
  onSelect,
}: {
  project: Project;
  index: number;
  total: number;
  onSelect: (p: Project) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const angle = (index / total) * Math.PI * 2;
  const radius = 1.5;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const accent = project.accent === "cyan" ? "#22d3ee" : "#8b5cf6";

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.4}>
      <group
        position={[x, 0.15, z]}
        rotation={[0, -angle + Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(project);
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <mesh castShadow>
          <boxGeometry args={[0.9, 0.55, 0.04]} />
          <meshStandardMaterial
            color="#0d0e17"
            emissive={accent}
            emissiveIntensity={hovered ? 0.6 : 0.25}
            roughness={0.3}
            metalness={0.5}
          />
        </mesh>
        <Html
          transform
          distanceFactor={2.4}
          position={[0, 0, 0.03]}
          occlude
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              width: 180,
              padding: "10px 12px",
              fontFamily: "monospace",
              color: "#e6e6ef",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 11, letterSpacing: 1, opacity: 0.6 }}>
              PROJECT
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>
              {project.name}
            </div>
          </div>
        </Html>
      </group>
    </Float>
  );
}

// ── Mechanical spider — decorative idle creature ─────────
// Note: the source model has no animation clips, so this is a
// simple procedural idle sway/bob rather than a rigged walk cycle.
function MechanicalSpider() {
  const { scene } = useGLTF("/models/mechanical_spider.glb");
  const ref = useRef<THREE.Group>(null);
  const cloned = useMemo(() => scene.clone(), [scene]);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime;
      ref.current.position.y = -0.9 + Math.sin(t * 1.4) * 0.04;
      ref.current.rotation.y = Math.sin(t * 0.3) * 0.4 + Math.PI * 0.15;
    }
  });

  return (
    <group ref={ref} position={[-2.6, -0.9, 1.6]} scale={0.16}>
      <primitive object={cloned} />
    </group>
  );
}
useGLTF.preload("/models/mechanical_spider.glb");

// ── Ambient particles ────────────────────────────────────
function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 400;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 25;
      arr[i * 3 + 1] = Math.random() * 10 - 1;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#22d3ee" size={0.02} transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

// ── Interaction tracker (drag / pan / zoom counts) ───────
function InteractionTracker({ onInteract }: { onInteract: () => void }) {
  const { gl } = useThree();

  useEffect(() => {
    const el = gl.domElement;
    const handler = () => onInteract();
    el.addEventListener("pointerdown", handler);
    el.addEventListener("wheel", handler);
    return () => {
      el.removeEventListener("pointerdown", handler);
      el.removeEventListener("wheel", handler);
    };
  }, [gl, onInteract]);

  return null;
}

export default function GalleryScene({
  onInteract,
  onSelectProject,
}: {
  onInteract: () => void;
  onSelectProject: (p: Project) => void;
}) {
  return (
    <Canvas
      shadows
      camera={{ position: [4, 2.4, 5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#07070c"]} />
        <fog attach="fog" args={["#07070c", 8, 22]} />

        <Environment files="/hdri/studio.hdr" background={false} environmentIntensity={0.6} />

        <ambientLight intensity={0.25} />
        <directionalLight
          position={[5, 6, 3]}
          intensity={0.9}
          color="#22d3ee"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-4, 2, -4]} intensity={0.6} color="#8b5cf6" />

        <Floor />
        <Pedestal />
        <Particles />
        <MechanicalSpider />

        {projects.map((p, i) => (
          <ProjectPanel
            key={p.slug}
            project={p}
            index={i}
            total={projects.length}
            onSelect={onSelectProject}
          />
        ))}

        <ContactShadows position={[0, -1.19, 0]} opacity={0.5} scale={10} blur={2} far={4} color="#22d3ee" />

        <OrbitControls
          makeDefault
          enablePan
          enableZoom
          minDistance={3}
          maxDistance={10}
          maxPolarAngle={Math.PI / 2.1}
          enableDamping
          dampingFactor={0.08}
          autoRotate
          autoRotateSpeed={0.3}
        />

        <InteractionTracker onInteract={onInteract} />
      </Suspense>
    </Canvas>
  );
}
