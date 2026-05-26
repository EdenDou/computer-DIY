"use client";

import { useState, useEffect } from "react";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";

function Fan({ position }: { position: [number, number, number] }) {
  const blades = useRef<Group>(null);
  useFrame((_, delta) => {
    if (blades.current) {
      blades.current.rotation.z += delta * 8;
    }
  });

  return (
    <group position={position}>
      <mesh>
        <torusGeometry args={[0.34, 0.025, 12, 48]} />
        <meshStandardMaterial color="#0c1018" metalness={0.5} roughness={0.2} />
      </mesh>
      <group ref={blades}>
        {[0, 1, 2, 3, 4].map((index) => (
          <mesh key={index} rotation={[0, 0, (Math.PI * 2 * index) / 5]}>
            <boxGeometry args={[0.08, 0.54, 0.02]} />
            <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={0.85} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function PcTower() {
  const rig = useRef<Group>(null);
  const rgb = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (rig.current) {
      rig.current.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.18;
    }
    if (rgb.current) {
      rgb.current.scale.y = 1 + Math.sin(clock.elapsedTime * 2) * 0.05;
    }
  });

  return (
    <group ref={rig} rotation={[0.05, -0.34, 0]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.4, 3.4, 1.28]} />
        <meshPhysicalMaterial color="#171b26" metalness={0.52} roughness={0.28} transmission={0.08} transparent opacity={0.48} />
      </mesh>
      <mesh position={[0, 0, 0.66]}>
        <boxGeometry args={[2.48, 3.48, 0.04]} />
        <meshPhysicalMaterial color="#9bd8ff" roughness={0.05} transmission={0.65} transparent opacity={0.23} />
      </mesh>
      <mesh position={[-0.66, -0.1, 0.22]}>
        <boxGeometry args={[0.95, 1.9, 0.08]} />
        <meshStandardMaterial color="#111827" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0.38, 0.52, 0.28]} rotation={[0, 0, -0.04]}>
        <boxGeometry args={[1.35, 0.42, 0.16]} />
        <meshStandardMaterial color="#202739" metalness={0.65} roughness={0.18} />
      </mesh>
      <mesh position={[0.38, 0.51, 0.39]} rotation={[0, 0, -0.04]}>
        <boxGeometry args={[1.22, 0.08, 0.08]} />
        <meshStandardMaterial color="#ff4d6d" emissive="#ff204f" emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[-0.7, 0.95, 0.34]}>
        <boxGeometry args={[0.65, 0.16, 0.12]} />
        <meshStandardMaterial color="#dce8ff" emissive="#45a7ff" emissiveIntensity={0.55} />
      </mesh>
      <mesh position={[-0.7, 0.68, 0.34]}>
        <boxGeometry args={[0.65, 0.16, 0.12]} />
        <meshStandardMaterial color="#dbeafe" emissive="#3b82f6" emissiveIntensity={0.55} />
      </mesh>
      <group position={[0.82, -0.74, 0.36]}>
        <Fan position={[0, 0, 0]} />
        <Fan position={[0, 0.76, 0]} />
        <Fan position={[0, 1.52, 0]} />
      </group>
      <mesh ref={rgb} position={[0, -1.56, 0.72]}>
        <boxGeometry args={[2.25, 0.05, 0.05]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}
export function ThreePcScene({ compact = false }: { compact?: boolean }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 如果还没在浏览器完全挂载，先返回一个好看的暗色加载占位框
  if (!isMounted) {
    return (
      <div className={`${compact ? "h-[360px]" : "h-[460px] md:h-[620px]"} w-full bg-slate-950 rounded-xl animate-pulse flex items-center justify-center text-slate-500 text-sm`}>
        3D 场景加载中...
      </div>
    );
  }

  return (
    <div className={compact ? "h-[360px]" : "h-[460px] w-full md:h-[620px]"}>
      <Canvas shadows dpr={[1, 1.7]}>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0.8, 6.4]} fov={38} />
          <ambientLight intensity={0.55} />
          <pointLight position={[3, 4, 3]} intensity={42} color="#3b82f6" />
          <pointLight position={[-4, -2, 4]} intensity={28} color="#ff4d6d" />
          <spotLight position={[0, 5, 5]} angle={0.3} penumbra={1} intensity={65} castShadow />
          <PcTower />
          <mesh position={[0, -1.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[2.2, 80]} />
            <meshStandardMaterial color="#0a0d13" roughness={0.8} />
          </mesh>
          <OrbitControls enablePan={false} minDistance={4.8} maxDistance={8.5} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
