"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingOrb({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  return (
    <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.5}>
      <Sphere args={[1 * scale, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          roughness={0.3}
          metalness={0.1}
          distort={0.15}
          speed={1}
          transparent
          opacity={0.3}
        />
      </Sphere>
    </Float>
  );
}

function SubtleParticles() {
  return (
    <Sparkles
      count={30}
      scale={10}
      size={1}
      speed={0.2}
      color="#1e3a5f"
      opacity={0.15}
    />
  );
}

function AnimatedGroup() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <FloatingOrb position={[-3, 1, -5]} color="#1e3a5f" scale={1.5} />
      <FloatingOrb position={[3, -1, -6]} color="#2a5a8f" scale={1} />
      <FloatingOrb position={[0, 2, -8]} color="#e0e8f0" scale={2} />
      <FloatingOrb position={[-2, -2, -4]} color="#c5a059" scale={0.6} />
      <SubtleParticles />
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} color="#ffffff" />
        <AnimatedGroup />
      </Canvas>
    </div>
  );
}
