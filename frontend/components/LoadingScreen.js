import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function LoadingPlanet() {
  const planet = useRef();
  const ring = useRef();

  useFrame(({ clock }) => {
    planet.current.rotation.y = clock.elapsedTime * .9;
    ring.current.rotation.z = clock.elapsedTime * .7;
  });

  return (
    <group>
      <mesh ref={planet}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial color="#22d3ee" emissive="#6d28d9" emissiveIntensity={.35} roughness={.38} metalness={.2} />
      </mesh>
      <mesh ref={ring} rotation={[1.1, .2, .4]}>
        <torusGeometry args={[1.45, .045, 16, 120]} />
        <meshBasicMaterial color="#ec4899" transparent opacity={.82} />
      </mesh>
      <pointLight position={[2, 2, 2]} color="#22d3ee" intensity={2.2} />
    </group>
  );
}

export default function LoadingScreen({ label = "Scanning market constellations" }) {
  return (
    <div className="cosmic-panel flex min-h-[260px] flex-col items-center justify-center gap-5 p-8 text-center">
      <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} className="h-32 w-32">
        <Canvas camera={{ position: [0, 0, 4], fov: 48 }}>
          <ambientLight intensity={.5} />
          <LoadingPlanet />
        </Canvas>
      </motion.div>
      <p className="font-orbitron text-sm text-cyan">{label}</p>
    </div>
  );
}
