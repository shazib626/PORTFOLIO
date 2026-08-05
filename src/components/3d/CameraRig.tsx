"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import * as THREE from "three";

const OVERVIEW_POS = new THREE.Vector3(0, 3.4, 2.6);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0, 0);

export default function CameraRig({
  focusPos,
}: {
  focusPos: THREE.Vector3 | null;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const lookAt = useRef(new THREE.Vector3().copy(OVERVIEW_TARGET));

  useEffect(() => {
    const controls = controlsRef.current;
    const targetPos = focusPos
      ? new THREE.Vector3(focusPos.x * 0.4, 0.55, focusPos.z * 0.4 + 0.55)
      : OVERVIEW_POS;
    const targetLook = focusPos ? focusPos.clone() : OVERVIEW_TARGET;

    gsap.to(camera.position, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: 1.3,
      ease: "power4.inOut",
    });
    gsap.to(lookAt.current, {
      x: targetLook.x,
      y: targetLook.y,
      z: targetLook.z,
      duration: 1.3,
      ease: "power4.inOut",
      onUpdate: () => {
        if (controls) {
          controls.target.copy(lookAt.current);
        }
      },
    });

    if (controls) controls.enabled = !focusPos;
  }, [focusPos, camera]);

  useFrame(() => {
    camera.lookAt(lookAt.current);
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableZoom
      minDistance={1.5}
      maxDistance={6}
      maxPolarAngle={Math.PI / 2.3}
      minPolarAngle={0.3}
      enableDamping
      dampingFactor={0.08}
    />
  );
}
