import React, { useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Points, PointMaterial, Float, Sphere, useTexture, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';

export const Mist = ({ opacity = 1 }: { opacity?: any }) => {
  const ref = useRef<THREE.Group>(null);
  const mistRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.01;
      ref.current.rotation.z = state.clock.getElapsedTime() * 0.005;
    }

    // Handle dynamic opacity if it's a MotionValue
    if (opacity && typeof opacity !== 'number') {
      const currentOpacity = opacity.get();
      ref.current?.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material) {
          (obj.material as THREE.Material).opacity = (obj.userData.baseOpacity || 0.01) * currentOpacity;
        }
      });
    }
  });

  return (
    <group ref={ref}>
      {/* Deep Space Stars - Significantly enhanced for high visibility */}
      <Stars radius={150} depth={50} count={15500} factor={12} saturation={1} fade speed={6} />

      {/* Foggy Layers - Multiple spheres for volume */}
      {[
        { s: 15, c: '#ffffff', o: 0.01 },
        { s: 20, c: '#4ca9ff', o: 0.005 },
        { s: 25, c: '#ffffff', o: 0.008 }
      ].map((layer, i) => (
        <mesh key={i} scale={[layer.s, layer.s, layer.s]} userData={{ baseOpacity: layer.o }}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color={layer.c}
            transparent
            opacity={layer.o * (typeof opacity === 'number' ? opacity : 1)}
            side={THREE.BackSide}
          />
        </mesh>
      ))}

      {/* Misty Overlay (closer to camera) */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, 0, 10]} scale={[20, 20, 1]} userData={{ baseOpacity: 0.03 }}>
          <planeGeometry args={[2, 2]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.03 * (typeof opacity === 'number' ? opacity : 1)}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Float>
    </group>
  );
};

export const Earth3D = ({ opacity = 1 }: { opacity?: any }) => {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Realistic Earth textures
  const [earthMap, cloudsMap, normalMap, specularMap] = useTexture([
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg'
  ]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (earthRef.current) {
      earthRef.current.rotation.y = time * 0.05;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = time * 0.07;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.1;
      ring1Ref.current.rotation.x = time * 0.05;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.15;
      ring2Ref.current.rotation.y = time * 0.08;
    }

    // Handle dynamic opacity
    if (opacity && typeof opacity !== 'number') {
      const currentOpacity = opacity.get();
      groupRef.current?.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material) {
          const mat = obj.material as THREE.Material;
          mat.opacity = (obj.userData.baseOpacity || 1) * currentOpacity;
        }
      });
    }
  });

  return (
    <group ref={groupRef} rotation={[0.4, 0, 0]}>
      {/* Atmosphere Glow */}
      <mesh scale={[1.25, 1.25, 1.25]} userData={{ baseOpacity: 0.15 }}>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshBasicMaterial
          color="#4ca9ff"
          transparent
          opacity={0.15 * (typeof opacity === 'number' ? opacity : 1)}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Tech Interface Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]} userData={{ baseOpacity: 0.3 }}>
        <torusGeometry args={[3.2, 0.01, 16, 100]} />
        <meshBasicMaterial color="#4ca9ff" transparent opacity={0.3 * (typeof opacity === 'number' ? opacity : 1)} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 4, Math.PI / 4, 0]} userData={{ baseOpacity: 0.2 }}>
        <torusGeometry args={[3.5, 0.005, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.2 * (typeof opacity === 'number' ? opacity : 1)} />
      </mesh>

      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.1}>
        <group>
          {/* Earth Surface */}
          <mesh ref={earthRef} userData={{ baseOpacity: 1 }}>
            <sphereGeometry args={[2.5, 64, 64]} />
            <meshStandardMaterial
              map={earthMap}
              normalMap={normalMap}
              roughnessMap={specularMap}
              normalScale={new THREE.Vector2(0.5, 0.5)}
              metalness={0.1}
              roughness={0.7}
              transparent
              opacity={typeof opacity === 'number' ? opacity : 1}
            />
          </mesh>

          {/* Clouds Layer */}
          <mesh ref={cloudsRef} scale={[1.02, 1.02, 1.02]} userData={{ baseOpacity: 0.4 }}>
            <sphereGeometry args={[2.5, 64, 64]} />
            <meshPhongMaterial
              map={cloudsMap}
              transparent
              opacity={0.4 * (typeof opacity === 'number' ? opacity : 1)}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </Float>

      {/* Lighting */}
      <directionalLight position={[10, 5, 10]} intensity={5} color="#ffffff" />
      <pointLight position={[-10, -5, -10]} intensity={3} color="#4ca9ff" />
      <spotLight position={[0, 0, 15]} angle={0.4} penumbra={1} intensity={4} color="#ffffff" />
      <pointLight position={[0, 0, 5]} intensity={1} color="#4ca9ff" />
      <ambientLight intensity={0.6} />
    </group>
  );
};

export const LayeredCards = ({ opacity = 1, scrollYProgress }: { opacity?: any, scrollYProgress?: any }) => {
  const cards = [
    { z: 30, color: '#ffffff', title: 'INNOVATION', desc: 'Pushing boundaries', offset: [-4, 2], parallax: 5 },
    { z: 20, color: '#4ca9ff', title: 'SCALABILITY', desc: 'Built for growth', offset: [4, -2], parallax: -3 },
    { z: 10, color: '#ffffff', title: 'PRECISION', desc: 'Meticulous code', offset: [-3, -3], parallax: 4 },
    { z: 0, color: '#4ca9ff', title: 'NEXUS', desc: 'The digital core', offset: [3, 3], parallax: -2 },
  ];

  return (
    <group>
      {cards.map((card, i) => (
        <CardItem key={i} card={card} opacity={opacity} scrollYProgress={scrollYProgress} />
      ))}
    </group>
  );
};

const CardItem = ({ card, opacity, scrollYProgress }: { card: any, opacity: any, scrollYProgress?: any }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      const scroll = scrollYProgress ? scrollYProgress.get() : 0;
      // Apply subtle parallax offset
      groupRef.current.position.y = card.offset[1] + (scroll * card.parallax);
      groupRef.current.position.x = card.offset[0] + (scroll * card.parallax * 0.5);

      // Handle dynamic opacity
      if (opacity && typeof opacity !== 'number') {
        const currentOpacity = opacity.get();
        groupRef.current.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.material) {
            const mat = obj.material as THREE.Material;
            mat.opacity = (obj.userData.baseOpacity || 1) * currentOpacity;
          }
          if (obj.type === 'Text') {
            // @ts-ignore
            obj.fillOpacity = (obj.userData.baseOpacity || 1) * currentOpacity;
          }
        });
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} position={[card.offset[0], card.offset[1], card.z]}>
        {/* Card Body - Glassmorphism effect */}
        <mesh userData={{ baseOpacity: 0.05 }}>
          <planeGeometry args={[6, 4]} />
          <meshStandardMaterial
            color={card.color}
            transparent
            opacity={0.05 * (typeof opacity === 'number' ? opacity : 1)}
            metalness={1}
            roughness={0}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Card Border */}
        <mesh userData={{ baseOpacity: 0.2 }}>
          <ringGeometry args={[3.5, 3.52, 4, 1, Math.PI / 4, Math.PI * 2]} />
          <meshBasicMaterial color={card.color} transparent opacity={0.2 * (typeof opacity === 'number' ? opacity : 1)} />
        </mesh>

        {/* Content */}
        <Text
          position={[-2.5, 1, 0.1]}
          fontSize={0.4}
          color={card.color}
          anchorX="left"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
          fillOpacity={0.8 * (typeof opacity === 'number' ? opacity : 1)}
          userData={{ baseOpacity: 0.8 }}
        >
          {card.title}
        </Text>

        <Text
          position={[-2.5, 0.4, 0.1]}
          fontSize={0.2}
          color={card.color}
          anchorX="left"
          fillOpacity={0.4 * (typeof opacity === 'number' ? opacity : 1)}
          userData={{ baseOpacity: 0.4 }}
        >
          {card.desc}
        </Text>

        {/* Decorative Lines */}
        <mesh position={[0, -1.5, 0.1]} userData={{ baseOpacity: 0.2 }}>
          <planeGeometry args={[5, 0.02]} />
          <meshBasicMaterial color={card.color} transparent opacity={0.2 * (typeof opacity === 'number' ? opacity : 1)} />
        </mesh>

        <pointLight position={[0, 0, 1]} intensity={5 * (typeof opacity === 'number' ? opacity : 1)} color={card.color} distance={10} />
      </group>
    </Float>
  );
};

export const FuturisticDoor = ({ openProgress, opacity }: { openProgress: number, opacity?: any }) => {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Smoothly open doors based on progress
  useFrame(() => {
    if (leftDoorRef.current && rightDoorRef.current) {
      // Swing open outward (hinged at the outer edges)
      leftDoorRef.current.rotation.y = openProgress * -Math.PI * 0.6;
      rightDoorRef.current.rotation.y = openProgress * Math.PI * 0.6;
    }

    if (groupRef.current && opacity) {
      const currentOpacity = typeof opacity === 'number' ? opacity : opacity.get();
      groupRef.current.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material) {
          const mat = obj.material as THREE.Material;
          mat.opacity = (obj.userData.baseOpacity || 1) * currentOpacity;
          mat.transparent = true;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 15]}>
      {/* Door Frame / Ground shadow */}
      <mesh position={[0, -4.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.8} />
      </mesh>

      {/* Left Door Panel - Hinged at x = -2 */}
      <group position={[-2, 0, 0]}>
        <group ref={leftDoorRef} position={[-2, 0, 0]}>
          <mesh position={[2, 0, 0]} userData={{ baseOpacity: 1 }}>
            <boxGeometry args={[4, 8, 0.1]} />
            <meshStandardMaterial
              color="#ffffff"
              metalness={0.2}
              roughness={0.8}
              emissive="#ffffff"
              emissiveIntensity={0.05}
              transparent
            />
          </mesh>
        </group>
      </group>

      {/* Right Door Panel - Hinged at x = 2 */}
      <group position={[2, 0, 0]}>
        <group ref={rightDoorRef} position={[2, 0, 0]}>
          <mesh position={[-2, 0, 0]} userData={{ baseOpacity: 1 }}>
            <boxGeometry args={[4, 8, 0.1]} />
            <meshStandardMaterial
              color="#ffffff"
              metalness={0.2}
              roughness={0.8}
              emissive="#ffffff"
              emissiveIntensity={0.05}
              transparent
            />
          </mesh>
        </group>
      </group>

      {/* Light Spill / Glow behind door */}
      <pointLight
        position={[0, 0, -2]}
        intensity={openProgress * 50}
        color="#ffffff"
        distance={20}
      />
    </group>
  );
};

export const EarthRevealContent = ({ opacity, logoProgress }: { opacity: any, logoProgress: any }) => {
  const groupRef = useRef<THREE.Group>(null);
  const logoGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const currentOpacity = typeof opacity === 'number' ? opacity : opacity.get();
      groupRef.current.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material) {
          const mat = obj.material as THREE.Material;
          mat.opacity = (obj.userData.baseOpacity || 1) * currentOpacity;
          mat.transparent = true;
        }
        if (obj.type === 'Text') {
          // @ts-ignore
          obj.fillOpacity = (obj.userData.baseOpacity || 1) * currentOpacity;
        }
      });
    }

    if (logoGroupRef.current) {
      const progress = typeof logoProgress === 'number' ? logoProgress : logoProgress.get();
      // Settle animation: move from far to position
      logoGroupRef.current.position.z = 5 - progress * 3;
      logoGroupRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 3D Logo "Settling" on Earth */}
      <group ref={logoGroupRef} position={[0, 0, 2]}>
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <group key={i} rotation={[0, 0, (angle * Math.PI) / 180]}>
            {/* Main thick segment (3D) */}
            <mesh position={[0.05, 0.35, 0]} userData={{ baseOpacity: 1 }}>
              <boxGeometry args={[0.2, 0.05, 0.05]} />
              <meshBasicMaterial color="#ffffff" transparent />
            </mesh>
            <mesh position={[0.15, 0.25, 0]} rotation={[0, 0, -Math.PI / 4]} userData={{ baseOpacity: 1 }}>
              <boxGeometry args={[0.15, 0.05, 0.05]} />
              <meshBasicMaterial color="#ffffff" transparent />
            </mesh>
            {/* Tech circle at the end of a branch (3D) */}
            <mesh position={[0.15, 0.45, 0]} userData={{ baseOpacity: 1 }}>
              <sphereGeometry args={[0.04, 16, 16]} />
              <meshBasicMaterial color="#ffffff" transparent />
            </mesh>
            <mesh position={[0.15, 0.4, 0]} userData={{ baseOpacity: 1 }}>
              <boxGeometry args={[0.02, 0.1, 0.02]} />
              <meshBasicMaterial color="#ffffff" transparent />
            </mesh>
          </group>
        ))}
      </group>

      {/* Title */}
      <Text
        position={[0, 1.8, 2]}
        fontSize={0.6}
        color="#ffffff"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
        anchorX="center"
        anchorY="middle"
        userData={{ baseOpacity: 1 }}
      >
        DARA NEXUS
      </Text>

      {/* Description */}
      <Text
        position={[0, -1.8, 2]}
        fontSize={0.15}
        maxWidth={3}
        lineHeight={1.6}
        textAlign="center"
        color="#aaaaaa"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
        anchorX="center"
        anchorY="top"
        userData={{ baseOpacity: 0.8 }}
      >
        Engineering excellence that feels local, scales global. We bridge the gap between ambitious ideas and scalable technology.
      </Text>
    </group>
  );
};

export const ParticleBackground = ({ scrollYProgress }: { scrollYProgress?: any }) => {
  const count = 2500;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.getElapsedTime();
      const scroll = scrollYProgress ? scrollYProgress.get() : 0;
      ref.current.rotation.y += 0.0002 + scroll * 0.005;
      ref.current.rotation.z += 0.0001 + scroll * 0.002;

      // Popping effect: modulate size and opacity for a much more vibrant "glimmer" look
      const material = ref.current.material as THREE.PointsMaterial;
      if (material) {
        const pulse = Math.sin(time * 3) * 0.5 + 0.5;
        // Strong base opacity and intense pulse for high visibility
        material.opacity = (0.6 + pulse * 0.4) + scroll * 0.4;
        // Larger size for a more cinematic galaxy feel
        material.size = 0.15 + pulse * 0.05;
      }
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
};