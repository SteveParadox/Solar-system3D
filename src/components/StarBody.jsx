import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";

const STAR_DEFAULTS = {
  name: "Unknown Star",
  radius: 2,
  position: [0, 0, 0],
  color: "#ffca5c",
  glowColor: "#ff9a3d",
  lightColor: "#ffd27a",
  lightIntensity: 9,
  lightDistance: 95,
};

function normalizeStar(star) {
  if (!star) return STAR_DEFAULTS;

  return {
    name: star.name || STAR_DEFAULTS.name,
    radius: toPositiveNumber(star.radius, STAR_DEFAULTS.radius),
    position: normalizePosition(star.position, STAR_DEFAULTS.position),
    color: star.color || STAR_DEFAULTS.color,
    glowColor: star.glowColor || star.color || STAR_DEFAULTS.glowColor,
    lightColor: star.lightColor || star.color || STAR_DEFAULTS.lightColor,
    lightIntensity: toPositiveNumber(star.lightIntensity, STAR_DEFAULTS.lightIntensity),
    lightDistance: toPositiveNumber(star.lightDistance, STAR_DEFAULTS.lightDistance),
  };
}

export default function StarBody({ star }) {
  const glowRef = useRef(null);
  const coronaRef = useRef(null);
  const flareRef = useRef(null);
  const safeStar = useMemo(() => normalizeStar(star), [star]);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;

    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(time * 1.7) * 0.035);
    }

    if (coronaRef.current) {
      coronaRef.current.scale.setScalar(1 + Math.sin(time * 1.1) * 0.055);
      coronaRef.current.rotation.y += delta * 0.04;
    }

    if (flareRef.current) {
      flareRef.current.rotation.z += delta * 0.16;
      flareRef.current.rotation.x += delta * 0.025;
    }
  });

  return (
    <group position={safeStar.position}>
      <pointLight
        intensity={safeStar.lightIntensity}
        distance={safeStar.lightDistance}
        decay={1.55}
        color={safeStar.lightColor}
      />

      <mesh ref={coronaRef}>
        <sphereGeometry args={[safeStar.radius * 1.8, 64, 64]} />
        <meshBasicMaterial
          color={safeStar.glowColor}
          transparent
          opacity={0.07}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={glowRef}>
        <sphereGeometry args={[safeStar.radius * 1.28, 64, 64]} />
        <meshBasicMaterial
          color={safeStar.glowColor}
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[safeStar.radius, 96, 96]} />
        <meshBasicMaterial color={safeStar.color} />
      </mesh>

      <mesh ref={flareRef} rotation={[Math.PI / 2.35, 0.2, 0]}>
        <torusGeometry args={[safeStar.radius * 1.35, safeStar.radius * 0.018, 12, 180]} />
        <meshBasicMaterial
          color={safeStar.glowColor}
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>

      <Html distanceFactor={16} position={[0, safeStar.radius * 1.8, 0]} center>
        <div className="sun-label">{safeStar.name}</div>
      </Html>
    </group>
  );
}

function normalizePosition(position, fallback) {
  if (!Array.isArray(position) || position.length < 3) return fallback;

  return [
    toFiniteNumber(position[0], fallback[0]),
    toFiniteNumber(position[1], fallback[1]),
    toFiniteNumber(position[2], fallback[2]),
  ];
}

function toFiniteNumber(value, fallback) {
  return Number.isFinite(value) ? value : fallback;
}

function toPositiveNumber(value, fallback) {
  const next = toFiniteNumber(value, fallback);
  return next > 0 ? next : fallback;
}

