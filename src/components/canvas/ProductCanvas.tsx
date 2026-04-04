"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Preload, AdaptiveDpr, AdaptiveEvents, Float, Sparkles, MeshTransmissionMaterial } from "@react-three/drei";
import { useWeather } from "@/hooks/useWeather";
import { useRef } from "react";
import * as THREE from "three";

function SunMesh() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.2;
      mesh.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.5, 4]} />
        <MeshTransmissionMaterial 
          backside 
          samples={4} 
          thickness={0.5} 
          roughness={0.2} 
          transmission={1} 
          ior={1.5} 
          chromaticAberration={0.06} 
          anisotropy={0.1}
          distortion={0.5}
          distortionScale={0.3}
          temporalDistortion={0.5}
          color="#ffb26b"
          attenuationDistance={2}
          attenuationColor="#ff7b54"
        />
      </mesh>
      <Sparkles count={40} scale={4} size={3} speed={0.4} color="#ffd494" opacity={0.5} />
    </Float>
  );
}

function CloudMesh() {
  const mesh = useRef<THREE.Mesh>(null);
  const mesh2 = useRef<THREE.Mesh>(null);
  const mesh3 = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    if (mesh.current) mesh.current.position.y = Math.sin(elapsed) * 0.1;
    if (mesh2.current) mesh2.current.position.y = Math.sin(elapsed + 1) * 0.1 - 0.2;
    if (mesh3.current) mesh3.current.position.y = Math.sin(elapsed + 2) * 0.1 - 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group>
        <mesh ref={mesh}>
          <sphereGeometry args={[1.2, 32, 32]} />
          <MeshTransmissionMaterial 
            backside 
            samples={4} 
            thickness={1} 
            roughness={0.4} 
            transmission={0.9} 
            ior={1.3} 
            color="#a0b0c0"
            attenuationDistance={3}
            attenuationColor="#4a5a6a"
          />
        </mesh>
        <mesh ref={mesh2} position={[0.8, -0.2, 0.4]}>
            <sphereGeometry args={[0.8, 32, 32]} />
            <MeshTransmissionMaterial backside samples={2} thickness={0.8} roughness={0.4} transmission={0.9} color="#a0b0c0" />
        </mesh>
        <mesh ref={mesh3} position={[-0.8, -0.3, 0.2]}>
            <sphereGeometry args={[0.7, 32, 32]} />
            <MeshTransmissionMaterial backside samples={2} thickness={0.8} roughness={0.4} transmission={0.9} color="#a0b0c0" />
        </mesh>
      </group>
      {/* Rain particles */}
      <Sparkles count={80} scale={[4, 4, 4]} size={1} speed={1.5} color="#88ccff" opacity={0.6} />
    </Float>
  );
}

export function ProductCanvas() {
  const { data } = useWeather();
  const code = data?.current?.weather_code !== undefined ? data.current.weather_code : 0;
  
  // Sunny or mainly clear
  const isSunny = code === 0 || code === 1 || code === 2;

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none opacity-80" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
         <ambientLight intensity={0.5} />
         <directionalLight position={[10, 10, 5]} intensity={1.5} />
         <Environment preset="city" />
         
         <group position={[3, 1, -2]}>
            {isSunny ? <SunMesh /> : <CloudMesh />}
         </group>

         <Preload all />
         <AdaptiveDpr pixelated />
         <AdaptiveEvents />
      </Canvas>
    </div>
  );
}
