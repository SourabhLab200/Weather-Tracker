"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Cloud, Sparkles, Float, ContactShadows, Preload, Environment } from "@react-three/drei";
import * as THREE from "three";

// WMO Weather Code Mapper to 3D Scenery state
export function get3DWeatherState(code: number) {
  // 0: Clear, 1, 2, 3: Mainly clear, partly cloudy, and overcast
  if (code === 0 || code === 1) return "sunny";
  if (code === 2 || code === 3) return "cloudy";
  if (code >= 51 && code <= 67) return "rainy";
  if (code >= 71 && code <= 86) return "snow";
  if (code >= 95) return "storm";
  return "cloudy";
}

function SunnyModel() {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((state, delta) => {
    mesh.current.rotation.y += delta * 0.4;
    mesh.current.rotation.x += delta * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[2, 8]} />
        <meshStandardMaterial color="#ffb26b" emissive="#ff7b54" emissiveIntensity={1.5} wireframe={false} />
      </mesh>
      <pointLight color="#ffb26b" intensity={2} distance={10} />
      <Sparkles count={50} scale={5} size={3} speed={0.4} color="#ffd494" opacity={0.6} />
    </Float>
  );
}

function CloudyModel() {
  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
      <Cloud opacity={0.6} speed={0.4} scale={1.5} position={[0, 0, 0]} color="#a0b0c0" />
      <Cloud opacity={0.4} speed={0.3} scale={1.2} position={[1, -1, 1]} color="#ffffff" />
    </Float>
  );
}

function RainyModel() {
  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
      <Cloud opacity={0.8} speed={0.4} scale={2} position={[0, 1, 0]} color="#5a6a7a" />
      <Sparkles count={150} scale={[4, 6, 4]} size={1.5} speed={2} color="#88ccff" opacity={0.8} />
    </Float>
  );
}

function SnowModel() {
  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
      <Cloud opacity={0.7} speed={0.4} scale={2} position={[0, 1, 0]} color="#e0e0e0" />
      <Sparkles count={100} scale={[5, 5, 5]} size={2} speed={0.5} color="#ffffff" opacity={1} />
    </Float>
  );
}

export function ThreeWeatherStage({ weatherCode }: { weatherCode: number }) {
  const state = get3DWeatherState(weatherCode);

  return (
    <div className="w-full h-full relative overflow-hidden">
      <div 
        className="absolute inset-0 z-10 pointer-events-none" 
        style={{ 
          background: "radial-gradient(circle at 75% 50%, transparent 0%, var(--color-surface) 80%)" 
        }} 
      />
      <Canvas 
        camera={{ position: [0, 0, 15], fov: 40 }} 
        dpr={[1, 2]}
        className="transition-opacity duration-1000"
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <pointLight position={[10, 10, 15]} intensity={2} color="#ffffff" />
        <directionalLight position={[-10, 10, 5]} intensity={1.5} color="#ffffff" />
        <Environment preset="night" />
        <Suspense fallback={null}>
          <group position={[5, 0, -2]}>
            {state === "sunny" && <SunnyModel />}
            {state === "cloudy" && <CloudyModel />}
            {state === "rainy" && <RainyModel />}
            {state === "snow" && <SnowModel />}
            {state === "storm" && <RainyModel />}
          </group>
          <ContactShadows position={[5, -5, 0]} opacity={0.4} scale={20} blur={4} far={8} color="#000000" />
        </Suspense>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 2.5} />
        <Preload all />
      </Canvas>
    </div>
  );
}
