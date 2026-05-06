import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import usePlanetTexture from "../hooks/usePlanetTexture";
import { getPlanetPosition } from "../utils/orbital";
import MoonSystem from "./MoonSystem";

function normalizePlanet(planet) {
  return {
    ...planet,
    name: planet?.name || "Unknown Planet",
    radius: Number.isFinite(planet?.radius) ? planet.radius : 0.5,
    distance: Number.isFinite(planet?.distance) ? planet.distance : 0,
    rotationSpeed: Number.isFinite(planet?.rotationSpeed) ? planet.rotationSpeed : 0,
    axialTilt: Number.isFinite(planet?.axialTilt) ? planet.axialTilt : 0,
    orbitTilt: Number.isFinite(planet?.orbitTilt) ? planet.orbitTilt : 0,
    color: planet?.color || "#778099",
    moons: Array.isArray(planet?.moons) ? planet.moons : [],
  };
}

export default function Planet({ planet, elapsed, onSelect }) {
  const spinGroupRef = useRef(null);
  const safePlanet = normalizePlanet(planet);
  const texture = usePlanetTexture(safePlanet.texture);
  const position = getPlanetPosition(safePlanet, elapsed);

  useFrame((_, delta) => {
    if (spinGroupRef.current) {
      spinGroupRef.current.rotation.y += delta * safePlanet.rotationSpeed;
    }
  });

  return (
    <group
      position={[position.x, position.y, position.z]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect?.(safePlanet.name);
      }}
    >
      <group rotation={[0, 0, safePlanet.axialTilt]}>
        <group ref={spinGroupRef}>
          <mesh>
            <sphereGeometry args={[safePlanet.radius, 64, 64]} />
            <meshStandardMaterial
              map={texture || null}
              color={texture ? "#ffffff" : safePlanet.color}
              roughness={0.82}
              metalness={0.02}
            />
          </mesh>
        </group>

        {safePlanet.hasRings && (
          <mesh rotation={[Math.PI / 2.25, 0, 0]}>
            <ringGeometry
              args={[
                safePlanet.ringInnerRadius || safePlanet.radius * 1.35,
                safePlanet.ringOuterRadius || safePlanet.radius * 2.1,
                96,
              ]}
            />
            <meshBasicMaterial
              color={safePlanet.ringColor || "#d8c99b"}
              transparent
              opacity={0.58}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        <AxisTiltMarker radius={safePlanet.radius} />
      </group>

      <MoonSystem moons={safePlanet.moons} elapsed={elapsed} />

      <Html distanceFactor={10} position={[0, safePlanet.radius + 0.55, 0]} center>
        <div className="planet-label">{safePlanet.name}</div>
      </Html>
    </group>
  );
}

function AxisTiltMarker({ radius }) {
  return (
    <line>
      <bufferGeometry
        setFromPoints={[
          new THREE.Vector3(0, -radius * 1.35, 0),
          new THREE.Vector3(0, radius * 1.35, 0),
        ]}
      />
      <lineBasicMaterial color="#ffffff" transparent opacity={0.28} />
    </line>
  );
}

