import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const generateParticles = (count: number) => {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const color1 = new THREE.Color("#00F5FF"); // Cyan
  const color2 = new THREE.Color("#8B5CF6"); // Purple
  const color3 = new THREE.Color("#3B82F6"); // Blue

  for (let i = 0; i < count; i++) {
    // Distributed inside a sphere-like or ellipsoid shape
    const r = Math.random() * 8 + 2;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    // Mix colors
    const mixRatio = Math.random();
    let c = color1;
    if (mixRatio > 0.6) {
      c = color2;
    } else if (mixRatio > 0.3) {
      c = color3;
    }
    
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  return [positions, colors] as const;
};

const ParticleCloud = ({ count = 1500 }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const { mouse } = useThree();

  // Generate particle positions and velocities
  const [positions, colors] = useMemo(() => generateParticles(count), [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    // Slow rotation over time
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.05;
    pointsRef.current.rotation.x = time * 0.02;

    // Mouse reaction: tilt the points based on cursor coordinates
    const targetX = mouse.x * 0.4;
    const targetY = mouse.y * 0.4;
    
    pointsRef.current.rotation.y += (targetX - pointsRef.current.rotation.y) * 0.1;
    pointsRef.current.rotation.x += (-targetY - pointsRef.current.rotation.x) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const FloatingShapes = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    // Wave movement
    meshRef.current.position.y = Math.sin(time * 0.5) * 0.3;
    
    // Rotation
    meshRef.current.rotation.y = time * 0.1;
    meshRef.current.rotation.x = time * 0.07;
  });

  return (
    <group ref={meshRef}>
      {/* Floating geometry in background */}
      <mesh position={[-4, 2, -2]} scale={0.5}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.15} />
      </mesh>
      <mesh position={[5, -2, -3]} scale={0.8}>
        <torusGeometry args={[1, 0.3, 8, 24]} />
        <meshBasicMaterial color="#00f5ff" wireframe transparent opacity={0.1} />
      </mesh>
    </group>
  );
};

export const ParticleUniverse: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-gradient-to-b from-[#050816] via-[#050816] to-[#0b1020]">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        <ParticleCloud count={1200} />
        <FloatingShapes />
      </Canvas>
    </div>
  );
};
