import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, OrbitControls, Stars, Torus } from "@react-three/drei";
import { Suspense, useRef } from "react";

function Blob() {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <Icosahedron ref={ref} args={[1.4, 4]}>
      <MeshDistortMaterial
        color="#22d3ee"
        emissive="#a78bfa"
        emissiveIntensity={0.35}
        roughness={0.15}
        metalness={0.6}
        distort={0.45}
        speed={1.6}
      />
    </Icosahedron>
  );
}

function Ring({ radius, color, tilt }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.3;
  });
  return (
    <group rotation={tilt}>
      <Torus ref={ref} args={[radius, 0.015, 16, 200]}>
        <meshBasicMaterial color={color} transparent opacity={0.7} />
      </Torus>
    </group>
  );
}

export default function FloatingScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={["#07091a"]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} color="#22d3ee" intensity={2} />
      <pointLight position={[-5, -3, -2]} color="#a78bfa" intensity={2} />
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
          <Blob />
        </Float>
        <Ring radius={2.2} color="#22d3ee" tilt={[Math.PI / 2.4, 0, 0]} />
        <Ring radius={2.6} color="#a78bfa" tilt={[Math.PI / 2, Math.PI / 4, 0]} />
        <Ring radius={3.0} color="#a3e635" tilt={[Math.PI / 3, -Math.PI / 4, 0]} />
        <Stars radius={40} depth={40} count={2500} factor={3} fade speed={0.5} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  );
}