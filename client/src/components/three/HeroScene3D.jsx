import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { NeuralCore3D } from './NeuralCore3D';
import { ParticleField } from './ParticleField';

export default function HeroScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.8} color="#8B5CF6" />
      <pointLight position={[-5, -4, 4]} intensity={1.5} color="#38BDF8" />
      <Suspense fallback={null}>
        <ParticleField count={240} />
        <NeuralCore3D />
      </Suspense>
    </Canvas>
  );
}
