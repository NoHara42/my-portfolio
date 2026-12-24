"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useScroll } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";
import type { Group } from "three";

import { SafeWebGLWrapper } from "./SafeWebGLWrapper";

function ThreeGreeting({ className }: { className: string }) {
  return (
    <SafeWebGLWrapper>
      <Canvas className={className} camera={{ position: [0, 0, 1] }}>
        {/* three r155 dropped legacy lights, PI keeps the old brightness */}
        <ambientLight intensity={0.2 * Math.PI} />
        <Stars />
      </Canvas>
    </SafeWebGLWrapper>
  );
}

function Stars() {
  const ref = useRef<Group>(null);
  const { scrollYProgress } = useScroll();

  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.x = scrollYProgress.get() * 2;
    ref.current.rotation.y = scrollYProgress.get() * 2;
  });

  return (
    <group ref={ref} rotation={[0, 0, Math.PI / 4]}>
      {Array(300)
        .fill(null)
        .map((_, idx) => (
          <Star key={idx} />
        ))}
    </group>
  );
}

function Star() {
  return (
    <>
      <mesh
        position={
          new THREE.Vector3(
            THREE.MathUtils.randFloatSpread(1000),
            THREE.MathUtils.randFloatSpread(1000),
            THREE.MathUtils.randFloatSpread(1000)
          )
        }
      >
        <octahedronGeometry args={[0.7, 4]}></octahedronGeometry>
        <meshToonMaterial color={0xffffff}></meshToonMaterial>
      </mesh>
    </>
  );
}

export default ThreeGreeting;
