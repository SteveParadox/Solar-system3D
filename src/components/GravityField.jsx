import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const GRAVITY_RINGS = [
  { radius: 6, speed: 0.25, opacity: 0.12 },
  { radius: 10, speed: 0.18, opacity: 0.09 },
  { radius: 15, speed: 0.13, opacity: 0.065 },
  { radius: 22, speed: 0.09, opacity: 0.045 },
  { radius: 31, speed: 0.065, opacity: 0.032 },
  { radius: 42, speed: 0.045, opacity: 0.024 },
];

function GravityRing({ radius, opacity }) {
  const points = useMemo(() => {
    const curve = new THREE.EllipseCurve(
      0,
      0,
      radius,
      radius,
      0,
      Math.PI * 2,
      false,
      0
    );

    return curve
      .getPoints(220)
      .map((point) => new THREE.Vector3(point.x, 0, point.y));
  }, [radius]);

  return (
    <line>
      <bufferGeometry setFromPoints={points} />
      <lineBasicMaterial color="#ffcc77" transparent opacity={opacity} />
    </line>
  );
}

function GravitySpoke({ angle, length }) {
  const points = useMemo(() => {
    const inner = 2.6;
    const outer = length;

    return [
      new THREE.Vector3(Math.cos(angle) * inner, 0, Math.sin(angle) * inner),
      new THREE.Vector3(Math.cos(angle) * outer, 0, Math.sin(angle) * outer),
    ];
  }, [angle, length]);

  return (
    <line>
      <bufferGeometry setFromPoints={points} />
      <lineBasicMaterial color="#ffb766" transparent opacity={0.055} />
    </line>
  );
}

export default function GravityField() {
  const groupRef = useRef(null);
  const pulseRef = useRef(null);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.018;
    }

    if (pulseRef.current) {
      const pulse = 1 + Math.sin(time * 1.8) * 0.025;
      pulseRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={pulseRef}>
        {GRAVITY_RINGS.map((ring) => (
          <GravityRing
            key={ring.radius}
            radius={ring.radius}
            opacity={ring.opacity}
          />
        ))}

        {Array.from({ length: 24 }).map((_, index) => {
          const angle = (index / 24) * Math.PI * 2;
          return <GravitySpoke key={index} angle={angle} length={42} />;
        })}
      </group>

      <mesh>
        <sphereGeometry args={[43, 64, 64]} />
        <meshBasicMaterial
          color="#ffb766"
          transparent
          opacity={0.018}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}