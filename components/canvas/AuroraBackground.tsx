"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
// @ts-expect-error missing types
import * as random from "maath/random/dist/maath-random.esm";
import * as THREE from "three";

function Stars(props: any) {
  const ref = useRef<any>(null);
  const sphere = useMemo(
    () => random.inSphere(new Float32Array(5000 * 3), { radius: 10 }),
    []
  );

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 50;
      ref.current.rotation.y -= delta / 60;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#8caab1"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

function AuroraGlows() {
  const glow1Ref = useRef<THREE.Mesh>(null);
  const glow2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (glow1Ref.current) {
      glow1Ref.current.position.y = Math.sin(t * 0.2) * 2;
      glow1Ref.current.position.x = Math.cos(t * 0.1) * 3;
    }
    if (glow2Ref.current) {
      glow2Ref.current.position.y = Math.cos(t * 0.2) * 2;
      glow2Ref.current.position.x = Math.sin(t * 0.1) * 3;
    }
  });

  return (
    <>
      <mesh ref={glow1Ref} position={[-4, 2, -5]}>
        <sphereGeometry args={[4, 32, 32]} />
        <meshBasicMaterial color="#0b2a25" transparent opacity={0.6} />
      </mesh>
      <mesh ref={glow2Ref} position={[4, -2, -5]}>
        <sphereGeometry args={[5, 32, 32]} />
        <meshBasicMaterial color="#0f3b39" transparent opacity={0.5} />
      </mesh>
    </>
  );
}

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-full h-full">
      {/* CSS Blur overlay for the soft aurora effect */}
      <div className="absolute inset-0 z-10 backdrop-blur-[100px]" />
      
      {/* Additional ambient CSS gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#144743] blur-[150px] opacity-40 mix-blend-screen" />
      <div className="absolute top-[30%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#0a2e2b] blur-[150px] opacity-50 mix-blend-screen" />
      <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-[#0e3b39] blur-[120px] opacity-40 mix-blend-screen" />

      <Canvas camera={{ position: [0, 0, 5] }}>
        <AuroraGlows />
        <Stars />
      </Canvas>
    </div>
  );
}
