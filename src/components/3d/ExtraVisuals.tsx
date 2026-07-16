import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Box, Torus, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

export const MapPin3D = () => {
  const pinRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (pinRef.current) {
      pinRef.current.rotation.y += 0.02;
    }
  });

  return (
    <group ref={pinRef}>
      <Float speed={5} rotationIntensity={2} floatIntensity={2}>
        {/* Pin Head */}
        <mesh position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={2} />
        </mesh>
        {/* Pin Body */}
        <mesh position={[0, 0.8, 0]}>
          <coneGeometry args={[0.6, 1.5, 32]} />
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={1} />
        </mesh>
      </Float>
      
      {/* Pulse Rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[0.2, 2, 32]} />
        <meshBasicMaterial color="#00f2ff" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

export const GrowthArrow3D = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1.5, 0]} />
        <MeshDistortMaterial
          color="#bc13fe"
          speed={2}
          distort={0.4}
          radius={1}
          emissive="#bc13fe"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
};

export const RotatingGear3D = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => { if (ref.current) ref.current.rotation.z += 0.02; });
  return (
    <group ref={ref}>
      <Torus args={[1, 0.4, 16, 32]}>
        <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={0.5} wireframe />
      </Torus>
      {[...Array(8)].map((_, i) => (
        <Box key={i} args={[0.4, 0.8, 0.4]} position={[Math.cos(i * Math.PI / 4) * 1.2, Math.sin(i * Math.PI / 4) * 1.2, 0]} rotation={[0, 0, i * Math.PI / 4]}>
          <meshStandardMaterial color="#00f2ff" />
        </Box>
      ))}
    </group>
  );
};

export const WireframeUI3D = () => {
  return (
    <Float speed={2} rotationIntensity={0.5}>
      <Box args={[2, 1.2, 0.1]}>
        <meshStandardMaterial color="#bc13fe" wireframe />
      </Box>
      <Box args={[0.5, 0.5, 0.05]} position={[-0.5, 0.2, 0.1]}>
        <meshStandardMaterial color="#00f2ff" opacity={0.5} transparent />
      </Box>
      <Box args={[0.8, 0.1, 0.05]} position={[0.4, 0.3, 0.1]}>
        <meshStandardMaterial color="#ffffff" />
      </Box>
    </Float>
  );
};

export const Device3D = () => {
  return (
    <Float speed={3}>
      <group rotation={[0.2, -0.4, 0]}>
        {/* Laptop */}
        <Box args={[2.5, 0.1, 1.8]} position={[0, -0.5, 0]}>
          <meshStandardMaterial color="#333" />
        </Box>
        <Box args={[2.5, 1.6, 0.1]} position={[0, 0.3, -0.9]} rotation={[-0.2, 0, 0]}>
          <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={0.2} />
        </Box>
        {/* Phone */}
        <Box args={[0.6, 1.2, 0.1]} position={[1.5, -0.2, 0.5]} rotation={[0, -0.5, 0]}>
          <meshStandardMaterial color="#bc13fe" emissive="#bc13fe" emissiveIntensity={0.2} />
        </Box>
      </group>
    </Float>
  );
};

export const Rocket3D = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.5;
    }
  });
  return (
    <group ref={ref} rotation={[0, 0, Math.PI / 4]}>
      <Cylinder args={[0.3, 0.5, 2, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#ffffff" />
      </Cylinder>
      <Sphere args={[0.3, 32, 32]} position={[0, 1, 0]}>
        <meshStandardMaterial color="#ff4444" />
      </Sphere>
      <Box args={[0.1, 0.8, 0.5]} position={[0, -0.6, 0.4]}>
        <meshStandardMaterial color="#bc13fe" />
      </Box>
      <Box args={[0.1, 0.8, 0.5]} position={[0, -0.6, -0.4]}>
        <meshStandardMaterial color="#bc13fe" />
      </Box>
    </group>
  );
};

export const Shield3D = () => {
  return (
    <Float speed={4} floatIntensity={2}>
      <mesh rotation={[0, 0, 0]}>
        <torusKnotGeometry args={[0.8, 0.3, 100, 16]} />
        <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={1} wireframe />
      </mesh>
      <Sphere args={[0.5, 32, 32]}>
        <meshStandardMaterial color="#bc13fe" opacity={0.3} transparent />
      </Sphere>
    </Float>
  );
};

export const Staircase3D = () => {
  return (
    <Float speed={2} rotationIntensity={0.5}>
      <group rotation={[0.4, -0.4, 0]}>
        {[...Array(5)].map((_, i) => (
          <Box key={i} args={[1, 0.2, 0.5]} position={[i * 0.5, i * 0.3, 0]}>
            <meshStandardMaterial color={i % 2 === 0 ? "#00f2ff" : "#bc13fe"} emissive={i % 2 === 0 ? "#00f2ff" : "#bc13fe"} emissiveIntensity={0.2} />
          </Box>
        ))}
        <mesh position={[2.5, 1.8, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <coneGeometry args={[0.3, 0.8, 32]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
        </mesh>
      </group>
    </Float>
  );
};
