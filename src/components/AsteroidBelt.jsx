import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

const DEFAULT_BELT = {
  name: "Unnamed Belt",
  innerRadius: 10,
  outerRadius: 14,
  count: 220,
  minSize: 0.02,
  maxSize: 0.08,
  orbitSpeed: 0.05,
  verticalSpread: 0.4,
  color: "#8a8178",
};

function normalizeBeltConfig(config) {
  if (!config) return null;

  const innerRadius = toPositiveNumber(config.innerRadius, DEFAULT_BELT.innerRadius);
  const outerRadius = Math.max(
    innerRadius + 0.01,
    toPositiveNumber(config.outerRadius, DEFAULT_BELT.outerRadius)
  );

  return {
    name: config.name || DEFAULT_BELT.name,
    innerRadius,
    outerRadius,
    count: Math.max(0, Math.floor(toPositiveNumber(config.count, DEFAULT_BELT.count))),
    minSize: toPositiveNumber(config.minSize, DEFAULT_BELT.minSize),
    maxSize: Math.max(
      toPositiveNumber(config.minSize, DEFAULT_BELT.minSize),
      toPositiveNumber(config.maxSize, DEFAULT_BELT.maxSize)
    ),
    orbitSpeed: toFiniteNumber(config.orbitSpeed, DEFAULT_BELT.orbitSpeed),
    verticalSpread: toPositiveNumber(config.verticalSpread, DEFAULT_BELT.verticalSpread),
    color: config.color || DEFAULT_BELT.color,
  };
}

function createAsteroids(config) {
  if (!config || config.count <= 0) return [];

  const asteroids = [];

  for (let i = 0; i < config.count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const radius =
      config.innerRadius +
      Math.random() * (config.outerRadius - config.innerRadius);

    const size =
      config.minSize + Math.random() * (config.maxSize - config.minSize);

    const y = (Math.random() - 0.5) * config.verticalSpread;

    asteroids.push({
      id: i,
      angle,
      radius,
      size,
      y,
      orbitOffset: Math.random() * Math.PI * 2,
      spinSpeed: 0.2 + Math.random() * 1.2,
      stretch: [
        0.8 + Math.random() * 0.8,
        0.7 + Math.random() * 0.7,
        0.8 + Math.random() * 0.8,
      ],
    });
  }

  return asteroids;
}

export default function AsteroidBelt({ config, elapsed }) {
  const groupRef = useRef(null);

  const normalizedConfig = useMemo(() => normalizeBeltConfig(config), [config]);
  const asteroids = useMemo(
    () => createAsteroids(normalizedConfig),
    [normalizedConfig]
  );

  useFrame((_, delta) => {
    if (!groupRef.current || !normalizedConfig) return;

    groupRef.current.children.forEach((child, index) => {
      const asteroid = asteroids[index];
      if (!asteroid) return;

      child.rotation.x += delta * asteroid.spinSpeed;
      child.rotation.y += delta * asteroid.spinSpeed * 0.7;

      const angle =
        asteroid.angle + elapsed * normalizedConfig.orbitSpeed + asteroid.orbitOffset;

      child.position.x = Math.cos(angle) * asteroid.radius;
      child.position.z = Math.sin(angle) * asteroid.radius;
      child.position.y = asteroid.y;
    });
  });

  if (!normalizedConfig || asteroids.length === 0) return null;

  return (
    <group ref={groupRef}>
      {asteroids.map((asteroid) => (
        <mesh
          key={asteroid.id}
          position={[
            Math.cos(asteroid.angle) * asteroid.radius,
            asteroid.y,
            Math.sin(asteroid.angle) * asteroid.radius,
          ]}
          scale={[
            asteroid.size * asteroid.stretch[0],
            asteroid.size * asteroid.stretch[1],
            asteroid.size * asteroid.stretch[2],
          ]}
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={normalizedConfig.color}
            roughness={0.95}
            metalness={0.03}
          />
        </mesh>
      ))}
    </group>
  );
}

function toFiniteNumber(value, fallback) {
  return Number.isFinite(value) ? value : fallback;
}

function toPositiveNumber(value, fallback) {
  const nextValue = toFiniteNumber(value, fallback);
  return nextValue > 0 ? nextValue : fallback;
}

