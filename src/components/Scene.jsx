import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial, Sphere, TorusKnot } from "@react-three/drei";

function Core() {
  const knot = useRef();
  useFrame((_, delta) => {
    if (knot.current) {
      knot.current.rotation.x += delta * 0.12;
      knot.current.rotation.y += delta * 0.2;
    }
  });
  return (
    <group>
      <Float speed={1.3} rotationIntensity={0.45} floatIntensity={0.7}>
        <TorusKnot ref={knot} args={[1.05, 0.28, 180, 24, 2, 3]}>
          <MeshDistortMaterial color="#1687ff" emissive="#073b82" emissiveIntensity={0.65}
            roughness={0.18} metalness={0.8} distort={0.22} speed={1.5} />
        </TorusKnot>
      </Float>
      <Float speed={1.8} floatIntensity={1}>
        <Sphere args={[0.16, 24, 24]} position={[1.65, 1.15, 0]}>
          <meshStandardMaterial color="#83c7ff" emissive="#167bff" emissiveIntensity={2} />
        </Sphere>
      </Float>
      <Float speed={1.1} floatIntensity={0.8}>
        <Sphere args={[0.1, 20, 20]} position={[-1.6, -0.9, 0.4]}>
          <meshStandardMaterial color="#d3eaff" emissive="#176dce" emissiveIntensity={1.8} />
        </Sphere>
      </Float>
    </group>
  );
}

export default function Scene() {
  return (
    <div className="scene" aria-label="Interactive 3D abstract blue sculpture">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 42 }} dpr={[1, 1.6]}>
        <ambientLight intensity={0.75} />
        <pointLight position={[4, 3, 4]} intensity={22} color="#4ca4ff" />
        <pointLight position={[-4, -2, 2]} intensity={12} color="#164bff" />
        <Suspense fallback={null}>
          <Stars radius={45} depth={25} count={900} factor={2.2} fade speed={0.35} />
          <Core />
        </Suspense>
      </Canvas>
    </div>
  );
}
