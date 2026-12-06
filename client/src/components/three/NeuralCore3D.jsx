import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ORBIT_NODES = [
  { angle: 0, radius: 2.35, speed: 0.45, color: '#38BDF8', scale: 0.14, yOffset: 0.25 },
  { angle: 2.1, radius: 2.55, speed: 0.35, color: '#8B5CF6', scale: 0.17, yOffset: -0.35 },
  { angle: 4.2, radius: 2.15, speed: 0.55, color: '#A78BFA', scale: 0.12, yOffset: 0.45 },
];

export function NeuralCore3D() {
  const groupRef = useRef(null);
  const outerShellRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const nodeRefs = useRef([]);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotX = state.pointer.y * 0.35;
      const targetRotY = state.pointer.x * 0.45;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.06
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        0.06
      );
    }

    if (outerShellRef.current) {
      outerShellRef.current.rotation.y += delta * (hovered ? 0.55 : 0.22);
      outerShellRef.current.rotation.z += delta * 0.12;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.28;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.21;
    }

    ORBIT_NODES.forEach((node, idx) => {
      const mesh = nodeRefs.current[idx];
      if (!mesh) return;
      const currentAngle = node.angle + t * node.speed;
      mesh.position.x = Math.cos(currentAngle) * node.radius;
      mesh.position.z = Math.sin(currentAngle) * node.radius;
      mesh.position.y = Math.sin(t * 1.1 + idx) * 0.35 + node.yOffset;
      mesh.rotation.x += delta * 0.9;
      mesh.rotation.y += delta * 0.7;
    });
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.65}>
        {/* Iridescent inner neural sphere */}
        <mesh scale={hovered ? 1.16 : 1.08}>
          <icosahedronGeometry args={[1.05, 4]} />
          <MeshDistortMaterial
            color="#4C1D95"
            emissive="#8B5CF6"
            emissiveIntensity={hovered ? 0.65 : 0.42}
            roughness={0.18}
            metalness={0.85}
            distort={hovered ? 0.38 : 0.26}
            speed={2.2}
          />
        </mesh>

        {/* Outer geometric wireframe lattice */}
        <mesh ref={outerShellRef}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.48}
          />
        </mesh>

        {/* Orbital rings */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[2.15, 0.014, 16, 96]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.45} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.1, -0.4, 0]}>
          <torusGeometry args={[2.45, 0.012, 16, 96]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.36} />
        </mesh>
      </Float>

      {/* Floating geometric satellite nodes */}
      {ORBIT_NODES.map((node, index) => (
        <mesh
          key={node.angle}
          ref={(el) => {
            nodeRefs.current[index] = el;
          }}
          scale={node.scale}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={0.75}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}
