import { useMemo, useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import usePlanetTexture from "../hooks/usePlanetTexture";
import { getMoonPosition, getOrbitPoints, getOrbitRotation } from "../utils/orbital";

function MoonOrbitRing({ radius, orbitTilt = 0 }) {
  const points = useMemo(() => getOrbitPoints(radius, 120), [radius]);

  return (
    <line rotation={getOrbitRotation(orbitTilt)}>
      <bufferGeometry setFromPoints={points} />
      <lineBasicMaterial color="#ffffff" transparent opacity={0.12} />
    </line>
  );
}

function normalizeMoon(moon) {
  return {
    ...moon,
    name: moon?.name || "Unknown Moon",
    radius: Number.isFinite(moon?.radius) ? moon.radius : 0.1,
    distance: Number.isFinite(moon?.distance) ? moon.distance : 1,
    orbitSpeed: Number.isFinite(moon?.orbitSpeed) ? moon.orbitSpeed : 0,
    rotationSpeed: Number.isFinite(moon?.rotationSpeed) ? moon.rotationSpeed : 0,
    orbitTilt: Number.isFinite(moon?.orbitTilt) ? moon.orbitTilt : 0,
    orbitOffset: Number.isFinite(moon?.orbitOffset) ? moon.orbitOffset : 0,
    color: moon?.color || "#b8b8b8",
  };
}

function Moon({ moon, elapsed }) {
  const meshRef = useRef(null);
  const safeMoon = normalizeMoon(moon);
  const texture = usePlanetTexture(safeMoon.texture);

  const position = useMemo(() => new THREE.Vector3(), []);
  const nextPosition = getMoonPosition(safeMoon, elapsed);

  position.set(nextPosition.x, nextPosition.y, nextPosition.z);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * safeMoon.rotationSpeed;
  });

  return (
    <group position={[position.x, position.y, position.z]}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[safeMoon.radius, 32, 32]} />
        <meshStandardMaterial
          map={texture || null}
          color={texture ? "#ffffff" : safeMoon.color}
          roughness={0.86}
          metalness={0.01}
        />
      </mesh>

      <Html distanceFactor={8} position={[0, safeMoon.radius + 0.22, 0]} center>
        <div className="moon-label">{safeMoon.name}</div>
      </Html>
    </group>
  );
}

export default function MoonSystem({ moons = [], elapsed }) {
  const safeMoons = Array.isArray(moons) ? moons : [];
  if (safeMoons.length === 0) return null;

  return (
    <group>
      {safeMoons.map((moon, index) => {
        const safeMoon = normalizeMoon(moon);

        return (
          <group key={safeMoon.id || safeMoon.name || `moon-${index}`}>
            <MoonOrbitRing radius={safeMoon.distance} orbitTilt={safeMoon.orbitTilt} />
            <Moon moon={safeMoon} elapsed={elapsed} />
          </group>
        );
      })}
    </group>
  );
}

