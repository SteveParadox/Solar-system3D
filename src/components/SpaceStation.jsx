import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";

function normalizeStation(station) {
  if (!station) return null;

  const position = Array.isArray(station.position) && station.position.length >= 3
    ? station.position
    : [0, 0, 0];

  return {
    ...station,
    name: station.name || "Unnamed Station",
    color: station.color || "#a8c7ff",
    position,
  };
}

export default function SpaceStation({ station }) {
  const stationRef = useRef(null);
  const safeStation = useMemo(() => normalizeStation(station), [station]);

  useFrame((_, delta) => {
    if (!stationRef.current) return;
    stationRef.current.rotation.y += delta * 0.18;
  });

  if (!safeStation) return null;

  return (
    <group ref={stationRef} position={safeStation.position}>
      <mesh>
        <boxGeometry args={[0.7, 0.22, 0.7]} />
        <meshStandardMaterial
          color={safeStation.color}
          metalness={0.55}
          roughness={0.28}
        />
      </mesh>

      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.75, 0.035, 12, 80]} />
        <meshStandardMaterial
          color="#dce7ff"
          metalness={0.35}
          roughness={0.2}
        />
      </mesh>

      <pointLight intensity={0.7} distance={4} color={safeStation.color} />

      <Html distanceFactor={9} position={[0, 0.75, 0]} center>
        <div className="station-label">{safeStation.name}</div>
      </Html>
    </group>
  );
}

