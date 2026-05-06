import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { getRegionTheme } from "../data/galacticRegions";

function createRng(seedInput) {
  let hash = 2166136261;
  const seed = String(seedInput || "space");

  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }

  return function nextRandom() {
    hash += 0x6d2b79f5;
    let value = Math.imul(hash ^ (hash >>> 15), 1 | hash);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function createPointGeometry(seed, count, minRadius, maxRadius, flattenY = 1) {
  const rng = createRng(seed);
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);
    const radius = minRadius + rng() * (maxRadius - minRadius);

    positions[index * 3] = Math.sin(phi) * Math.cos(theta) * radius;
    positions[index * 3 + 1] = Math.cos(phi) * radius * flattenY;
    positions[index * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

function createNebulae(seed, theme) {
  const rng = createRng(`${seed}-nebula`);
  const colors = [
    theme.primaryColor || "#87bfff",
    theme.secondaryColor || "#d6ecff",
    theme.hazeColor || "#7db5ff",
    "#b38cff",
    "#74d6c3",
    "#ff9d7a",
  ];

  return Array.from({ length: 8 }, (_, index) => {
    const angle = rng() * Math.PI * 2;
    const radius = 34 + rng() * 68;
    return {
      id: `nebula-${index}`,
      position: [
        Math.cos(angle) * radius,
        (rng() - 0.5) * 28,
        Math.sin(angle) * radius,
      ],
      scale: [10 + rng() * 18, 5 + rng() * 11, 10 + rng() * 18],
      color: colors[index % colors.length],
      opacity: 0.025 + rng() * 0.035,
    };
  });
}

function createDistantGalaxies(seed) {
  const rng = createRng(`${seed}-galaxies`);
  return Array.from({ length: 6 }, (_, index) => {
    const angle = rng() * Math.PI * 2;
    const radius = 92 + rng() * 58;
    return {
      id: `distant-galaxy-${index}`,
      position: [
        Math.cos(angle) * radius,
        -18 + rng() * 48,
        Math.sin(angle) * radius,
      ],
      rotation: [rng() * Math.PI, rng() * Math.PI, rng() * Math.PI],
      scale: 0.8 + rng() * 1.8,
      color: rng() > 0.5 ? "#9fd7ff" : "#ffd1a3",
    };
  });
}

function createBeacons(seed) {
  const rng = createRng(`${seed}-beacons`);
  return Array.from({ length: 7 }, (_, index) => {
    const angle = rng() * Math.PI * 2;
    const radius = 24 + rng() * 46;
    return {
      id: `beacon-${index}`,
      label: index % 3 === 0 ? "Relay buoy" : index % 3 === 1 ? "Chart marker" : "Science buoy",
      position: [
        Math.cos(angle) * radius,
        -2 + rng() * 8,
        Math.sin(angle) * radius,
      ],
      color: index % 2 === 0 ? "#9bffd7" : "#9fd7ff",
      phase: rng() * Math.PI * 2,
    };
  });
}

export default function DeepSpaceEnvironment({ activeSystem, elapsed }) {
  const groupRef = useRef(null);
  const seed = activeSystem?.id || "sol";
  const theme = getRegionTheme(activeSystem?.regionId);

  const starGeometry = useMemo(
    () => createPointGeometry(`${seed}-deep-stars`, 1800, 80, 170, 0.72),
    [seed]
  );

  const clusterGeometry = useMemo(
    () => createPointGeometry(`${seed}-clusters`, 520, 45, 125, 0.38),
    [seed]
  );

  const dustGeometry = useMemo(
    () => createPointGeometry(`${seed}-dust`, 900, 28, 118, 0.14),
    [seed]
  );

  const nebulae = useMemo(() => createNebulae(seed, theme), [seed, theme]);
  const galaxies = useMemo(() => createDistantGalaxies(seed), [seed]);
  const beacons = useMemo(() => createBeacons(seed), [seed]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.0025;
  });

  return (
    <group ref={groupRef}>
      <points geometry={starGeometry}>
        <pointsMaterial
          color="#eaf6ff"
          size={0.12}
          sizeAttenuation
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </points>

      <points geometry={clusterGeometry}>
        <pointsMaterial
          color={theme.secondaryColor || "#d6ecff"}
          size={0.22}
          sizeAttenuation
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </points>

      <points geometry={dustGeometry} rotation={[0.08, 0, -0.12]}>
        <pointsMaterial
          color={theme.dustColor || "#3e5b83"}
          size={0.18}
          sizeAttenuation
          transparent
          opacity={0.36}
          depthWrite={false}
        />
      </points>

      {nebulae.map((nebula) => (
        <mesh
          key={nebula.id}
          position={nebula.position}
          scale={nebula.scale}
          rotation={[elapsed * 0.004, elapsed * 0.006, 0]}
        >
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color={nebula.color}
            transparent
            opacity={nebula.opacity}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {galaxies.map((galaxy) => (
        <group
          key={galaxy.id}
          position={galaxy.position}
          rotation={galaxy.rotation}
          scale={galaxy.scale}
        >
          <mesh>
            <circleGeometry args={[2.2, 64]} />
            <meshBasicMaterial
              color={galaxy.color}
              transparent
              opacity={0.13}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh rotation={[0, 0, elapsed * 0.01]}>
            <ringGeometry args={[0.5, 2.5, 96]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.08}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}

      {beacons.map((beacon) => {
        const pulse = 0.65 + Math.sin(elapsed * 2 + beacon.phase) * 0.25;
        return (
          <group key={beacon.id} position={beacon.position}>
            <mesh scale={pulse}>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshBasicMaterial color={beacon.color} transparent opacity={0.82} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.35, 0.38, 28]} />
              <meshBasicMaterial color={beacon.color} transparent opacity={0.28} side={THREE.DoubleSide} />
            </mesh>
            <Html distanceFactor={18} position={[0, 0.42, 0]} center>
              <div className="beacon-label">{beacon.label}</div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
