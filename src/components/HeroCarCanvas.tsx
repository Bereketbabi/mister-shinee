import { Component, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

type GarageMode = 'showroom' | 'foam' | 'night';

interface HeroCarCanvasProps {
  mode: GarageMode;
  onLoaded?: () => void;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function MustangModel({ onLoaded }: { onLoaded?: () => void }) {
  const { scene } = useGLTF('/models/mustang.glb', '/draco/gltf/');

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    onLoaded?.();
  }, [scene, onLoaded]);

  return (
    <primitive
      object={scene}
      scale={1.08}
      position={[0.85, -0.62, 0]}
      rotation={[0, -Math.PI / 5, 0]}
    />
  );
}

function GarageEnvironment({ mode }: { mode: GarageMode }) {
  const accentColor =
    mode === 'foam' ? '#67e8f9' : mode === 'night' ? '#00e0cf' : '#e2e8f0';
  const rimIntensity = mode === 'night' ? 3.5 : mode === 'foam' ? 2.8 : 2.2;

  return (
    <>
      <ambientLight intensity={mode === 'night' ? 0.35 : 0.6} />
      <spotLight
        position={[4, 7, 5]}
        angle={0.45}
        penumbra={0.9}
        intensity={mode === 'night' ? 90 : 120}
        color="#ffffff"
        castShadow
      />
      <spotLight
        position={[-6, 4, -4]}
        angle={0.5}
        penumbra={1}
        intensity={95}
        color="#00e0cf"
      />
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={rimIntensity}
          color={accentColor}
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#00e0cf"
          position={[-5, 2, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 1.4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#ffffff"
          position={[5, 2.5, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 1.5, 1]}
        />
      </Environment>
      <ContactShadows
        position={[0.85, -0.64, 0]}
        opacity={0.75}
        scale={12}
        blur={2.2}
        far={4}
        color="#001214"
      />
    </>
  );
}

export default function HeroCarCanvas({ mode, onLoaded }: HeroCarCanvasProps) {
  const [ready, setReady] = useState(false);

  return (
    <WebGLErrorBoundary>
      <div
        data-cursor="rotate3d"
        className={`w-full h-full cursor-grab active:cursor-grabbing transition-opacity duration-1000 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Canvas
          dpr={[1, 2]}
          shadows
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          camera={{ fov: 38, position: [3.2, 1.55, 6.2] }}
        >
          <Suspense fallback={null}>
            <GarageEnvironment mode={mode} />
            <MustangModel
              onLoaded={() => {
                setReady(true);
                onLoaded?.();
              }}
            />
          </Suspense>
          <OrbitControls
            target={[0.6, -0.1, 0]}
            enablePan={false}
            enableZoom={false}
            autoRotate
            autoRotateSpeed={mode === 'foam' ? 0.9 : 0.55}
            minPolarAngle={Math.PI / 3.8}
            maxPolarAngle={Math.PI / 2.12}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
