"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  MeshWobbleMaterial,
  Sphere,
  Torus,
  RoundedBox,
  Environment,
  Sparkles,
  Text3D,
  Center,
} from "@react-three/drei";
import * as THREE from "three";

function FloatingTooth({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1.2}>
      <group ref={meshRef} position={position} scale={scale}>
        {/* Tooth crown - rounded box */}
        <RoundedBox args={[1.2, 1, 0.8]} radius={0.3} smoothness={4}>
          <MeshDistortMaterial
            color="#f0f0f0"
            roughness={0.1}
            metalness={0.3}
            distort={0.2}
            speed={2}
          />
        </RoundedBox>
        {/* Roots */}
        <Sphere args={[0.15, 16, 16]} position={[-0.3, -0.7, 0]}>
          <meshStandardMaterial color="#e8e8e8" roughness={0.2} metalness={0.2} />
        </Sphere>
        <Sphere args={[0.15, 16, 16]} position={[0.3, -0.7, 0]}>
          <meshStandardMaterial color="#e8e8e8" roughness={0.2} metalness={0.2} />
        </Sphere>
      </group>
    </Float>
  );
}

function GoldRing({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.3 + 0.5;
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
      <Torus args={[0.8, 0.15, 32, 64]} position={position} scale={scale} ref={meshRef}>
        <meshStandardMaterial
          color="#c5a059"
          roughness={0.15}
          metalness={0.9}
          envMapIntensity={2}
        />
      </Torus>
    </Float>
  );
}

function DiamondShape({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.008;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
    }
  });

  const octaGeometry = useMemo(() => {
    return new THREE.OctahedronGeometry(0.6, 0);
  }, []);

  return (
    <Float speed={1.8} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale} geometry={octaGeometry}>
        <MeshWobbleMaterial
          color="#1e3a5f"
          factor={0.3}
          speed={1}
          roughness={0.1}
          metalness={0.7}
        />
      </mesh>
    </Float>
  );
}

function Particles() {
  return (
    <Sparkles
      count={100}
      scale={12}
      size={2}
      speed={0.4}
      color="#c5a059"
      opacity={0.5}
    />
  );
}

function FloatingSphere({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={1.5}>
      <Sphere args={[0.5 * scale, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          roughness={0.1}
          metalness={0.8}
          distort={0.4}
          speed={2}
        />
      </Sphere>
    </Float>
  );
}

function AnimatedGroup() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main tooth - center */}
      <FloatingTooth position={[0, 0, 0]} scale={1.2} />

      {/* Gold rings */}
      <GoldRing position={[-3, 1.5, -2]} scale={0.7} />
      <GoldRing position={[3.5, -1, -1]} scale={0.5} />
      <GoldRing position={[1, 2.5, -3]} scale={0.4} />

      {/* Geometric accents */}
      <DiamondShape position={[-2.5, -1.5, -1]} scale={0.8} />
      <DiamondShape position={[2.5, 2, -2]} scale={0.5} />

      {/* Floating spheres */}
      <FloatingSphere position={[-4, 0, -3]} color="#1e3a5f" scale={0.6} />
      <FloatingSphere position={[4, -0.5, -2]} color="#c5a059" scale={0.4} />
      <FloatingSphere position={[0, 3, -4]} color="#e0e0e0" scale={0.3} />
      <FloatingSphere position={[-1.5, -2.5, -2]} color="#c5a059" scale={0.25} />

      {/* Particles */}
      <Particles />
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <directionalLight position={[-3, 2, 4]} intensity={0.5} color="#c5a059" />
        <pointLight position={[0, 3, 3]} intensity={0.8} color="#ffffff" />
        <spotLight position={[0, 5, 0]} angle={0.5} penumbra={1} intensity={0.5} color="#c5a059" />

        <Environment preset="studio" />

        <AnimatedGroup />
      </Canvas>
    </div>
  );
}
