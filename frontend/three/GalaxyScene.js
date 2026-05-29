import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Stars() {
  const ref = useRef();
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(2600 * 3);
    const col = new Float32Array(2600 * 3);
    const palette = [new THREE.Color("#f8fafc"), new THREE.Color("#22d3ee"), new THREE.Color("#ec4899")];

    for (let i = 0; i < 2600; i += 1) {
      const radius = 18 + Math.random() * 62;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * .45;
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const color = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }
    return [pos, col];
  }, []);

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * .018;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * .12) * .04;
    ref.current.material.opacity = .68 + Math.sin(clock.elapsedTime * 1.8) * .12;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={.075} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Planet({ position, color, size, speed }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * speed;
    ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed) * .22;
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 48, 48]} />
      <meshStandardMaterial color={color} roughness={.45} metalness={.25} emissive={color} emissiveIntensity={.08} />
    </mesh>
  );
}

function MilkyWay() {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.z = -.34 + Math.sin(clock.elapsedTime * .06) * .035;
  });
  return (
    <mesh ref={ref} position={[0, 0, -18]} rotation={[0, 0, -.34]}>
      <torusGeometry args={[15, 1.35, 16, 180]} />
      <meshBasicMaterial color="#9d7cff" transparent opacity={.18} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function BlackHole() {
  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.z = clock.elapsedTime * .34;
  });
  return (
    <group position={[7.2, 1.9, -8]} ref={ref}>
      <mesh>
        <torusGeometry args={[1.18, .18, 36, 160]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={.7} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh>
        <sphereGeometry args={[.62, 48, 48]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      <pointLight color="#ec4899" intensity={1.5} distance={7} />
    </group>
  );
}

export default function GalaxyScene() {
  return (
    <div className="fixed inset-0 -z-10 bg-void">
      <Canvas camera={{ position: [0, 0, 9], fov: 62 }}>
        <color attach="background" args={["#03040b"]} />
        <fog attach="fog" args={["#03040b", 12, 72]} />
        <ambientLight intensity={.28} />
        <pointLight position={[0, 4, 4]} intensity={1.4} color="#22d3ee" />
        <Stars />
        <MilkyWay />
        <BlackHole />
        <Planet position={[-7.5, -2.2, -8]} color="#8b5cf6" size={1.12} speed={.36} />
        <Planet position={[5.8, -2.8, -12]} color="#22d3ee" size={.62} speed={.55} />
        <Planet position={[-4.8, 2.5, -10]} color="#f8fafc" size={.36} speed={.25} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(236,72,153,.18),transparent_30%),radial-gradient(circle_at_80%_35%,rgba(34,211,238,.13),transparent_28%),linear-gradient(180deg,rgba(3,4,11,.2),rgba(3,4,11,.82))]" />
    </div>
  );
}
