import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const DEFAULT_BLACK_HOLE_VISUAL = {
  name: "Unnamed Singularity",
  position: [0, 0, 0],
  eventHorizonRadius: 1.35,
  accretionDiskInnerRadius: 2.1,
  accretionDiskOuterRadius: 5.2,
  gravityRadius: 17,
  lensingRadius: 7.2,
  lensingShellOpacity: 0.085,
  lensingRingRadius: 1.85,
  lensingArcRadius: 6.2,
  labelHeight: 3.6,
};

function normalizeBlackHoleVisual(blackHole) {
  if (!blackHole) return null;

  const eventHorizonRadius = toPositiveNumber(
    blackHole.eventHorizonRadius,
    DEFAULT_BLACK_HOLE_VISUAL.eventHorizonRadius
  );

  const accretionDiskInnerRadius = Math.max(
    eventHorizonRadius * 1.25,
    toPositiveNumber(
      blackHole.accretionDiskInnerRadius,
      DEFAULT_BLACK_HOLE_VISUAL.accretionDiskInnerRadius
    )
  );

  const accretionDiskOuterRadius = Math.max(
    accretionDiskInnerRadius + 0.5,
    toPositiveNumber(
      blackHole.accretionDiskOuterRadius,
      DEFAULT_BLACK_HOLE_VISUAL.accretionDiskOuterRadius
    )
  );

  return {
    name: blackHole.name || DEFAULT_BLACK_HOLE_VISUAL.name,
    position: normalizeVector3(blackHole.position, DEFAULT_BLACK_HOLE_VISUAL.position),
    eventHorizonRadius,
    accretionDiskInnerRadius,
    accretionDiskOuterRadius,
    gravityRadius: Math.max(
      accretionDiskOuterRadius + 0.5,
      toPositiveNumber(blackHole.gravityRadius, DEFAULT_BLACK_HOLE_VISUAL.gravityRadius)
    ),
    lensingRadius: Math.max(
      accretionDiskOuterRadius + 0.5,
      toPositiveNumber(blackHole.lensingRadius, DEFAULT_BLACK_HOLE_VISUAL.lensingRadius)
    ),
    lensingShellOpacity: clamp(
      toFiniteNumber(
        blackHole.lensingShellOpacity,
        DEFAULT_BLACK_HOLE_VISUAL.lensingShellOpacity
      ),
      0,
      0.25
    ),
    lensingRingRadius: Math.max(
      eventHorizonRadius * 1.1,
      toPositiveNumber(blackHole.lensingRingRadius, DEFAULT_BLACK_HOLE_VISUAL.lensingRingRadius)
    ),
    lensingArcRadius: Math.max(
      eventHorizonRadius * 2,
      toPositiveNumber(blackHole.lensingArcRadius, DEFAULT_BLACK_HOLE_VISUAL.lensingArcRadius)
    ),
    labelHeight: toFiniteNumber(blackHole.labelHeight, DEFAULT_BLACK_HOLE_VISUAL.labelHeight),
  };
}

function LensingArc({ radius, startAngle, arcLength, yOffset = 0, opacity = 0.22 }) {
  const points = useMemo(() => {
    const curve = new THREE.EllipseCurve(
      0,
      0,
      radius,
      radius,
      startAngle,
      startAngle + arcLength,
      false,
      0
    );

    return curve
      .getPoints(80)
      .map((point) => new THREE.Vector3(point.x, yOffset, point.y));
  }, [radius, startAngle, arcLength, yOffset]);

  return (
    <line>
      <bufferGeometry setFromPoints={points} />
      <lineBasicMaterial
        color="#aebcff"
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </line>
  );
}

function LensingShell({ blackHole }) {
  const shellRef = useRef(null);
  const innerShellRef = useRef(null);
  const materialRef = useRef(null);
  const innerMaterialRef = useRef(null);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;

    if (shellRef.current) {
      shellRef.current.rotation.y += delta * 0.035;
      shellRef.current.rotation.x += delta * 0.012;

      const pulse = 1 + Math.sin(time * 1.35) * 0.018;
      shellRef.current.scale.setScalar(pulse);
    }

    if (innerShellRef.current) {
      innerShellRef.current.rotation.y -= delta * 0.05;
      innerShellRef.current.rotation.z += delta * 0.018;

      const pulse = 1 + Math.sin(time * 1.8) * 0.012;
      innerShellRef.current.scale.setScalar(pulse);
    }

    if (materialRef.current) {
      materialRef.current.opacity =
        blackHole.lensingShellOpacity + Math.sin(time * 2.2) * 0.018;
    }

    if (innerMaterialRef.current) {
      innerMaterialRef.current.opacity = 0.045 + Math.sin(time * 2.7) * 0.012;
    }
  });

  return (
    <>
      <mesh ref={shellRef}>
        <sphereGeometry args={[blackHole.lensingRadius, 96, 96]} />
        <meshBasicMaterial
          ref={materialRef}
          color="#8ea2ff"
          transparent
          opacity={blackHole.lensingShellOpacity}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={innerShellRef}>
        <sphereGeometry args={[blackHole.lensingRadius * 0.72, 96, 96]} />
        <meshBasicMaterial
          ref={innerMaterialRef}
          color="#d4ddff"
          transparent
          opacity={0.045}
          wireframe
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

function WarpedBackgroundArcs({ blackHole }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.025;
    groupRef.current.rotation.z -= delta * 0.008;
  });

  return (
    <group ref={groupRef} rotation={[0.3, 0.25, -0.15]}>
      <LensingArc
        radius={blackHole.lensingArcRadius}
        startAngle={0.2}
        arcLength={1.1}
        yOffset={0.18}
        opacity={0.26}
      />
      <LensingArc
        radius={blackHole.lensingArcRadius * 0.86}
        startAngle={2.2}
        arcLength={0.85}
        yOffset={-0.25}
        opacity={0.18}
      />
      <LensingArc
        radius={blackHole.lensingArcRadius * 1.08}
        startAngle={4.1}
        arcLength={1.25}
        yOffset={0.08}
        opacity={0.14}
      />
      <LensingArc
        radius={blackHole.lensingArcRadius * 0.62}
        startAngle={5.4}
        arcLength={0.7}
        yOffset={-0.12}
        opacity={0.2}
      />
    </group>
  );
}

export default function BlackHole({ blackHole }) {
  const normalizedBlackHole = useMemo(
    () => normalizeBlackHoleVisual(blackHole),
    [blackHole]
  );

  const diskRef = useRef(null);
  const innerDiskRef = useRef(null);
  const glowRef = useRef(null);
  const photonRingRef = useRef(null);
  const lensingRingRef = useRef(null);

  useFrame(({ clock }, delta) => {
    if (!normalizedBlackHole) return;

    const time = clock.elapsedTime;

    if (diskRef.current) diskRef.current.rotation.z += delta * 0.22;
    if (innerDiskRef.current) innerDiskRef.current.rotation.z -= delta * 0.35;
    if (glowRef.current) glowRef.current.rotation.y += delta * 0.08;

    if (photonRingRef.current) {
      photonRingRef.current.rotation.z += delta * 0.18;
      const pulse = 1 + Math.sin(time * 2.1) * 0.025;
      photonRingRef.current.scale.setScalar(pulse);
    }

    if (lensingRingRef.current) {
      lensingRingRef.current.rotation.z -= delta * 0.12;
      lensingRingRef.current.rotation.y += delta * 0.05;
    }
  });

  if (!normalizedBlackHole) return null;

  return (
    <group position={normalizedBlackHole.position}>
      <mesh>
        <sphereGeometry args={[normalizedBlackHole.gravityRadius, 64, 64]} />
        <meshBasicMaterial
          color="#5e72ff"
          transparent
          opacity={0.025}
          depthWrite={false}
        />
      </mesh>

      <LensingShell blackHole={normalizedBlackHole} />
      <WarpedBackgroundArcs blackHole={normalizedBlackHole} />

      <mesh>
        <sphereGeometry args={[normalizedBlackHole.eventHorizonRadius, 96, 96]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      <mesh ref={photonRingRef} rotation={[Math.PI / 2.1, 0.08, 0]}>
        <torusGeometry
          args={[
            normalizedBlackHole.eventHorizonRadius * 1.22,
            0.035,
            16,
            180,
          ]}
        />
        <meshBasicMaterial
          color="#e6ecff"
          transparent
          opacity={0.72}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={lensingRingRef} rotation={[Math.PI / 2.35, -0.18, 0]}>
        <torusGeometry
          args={[
            normalizedBlackHole.lensingRingRadius,
            0.025,
            16,
            180,
          ]}
        />
        <meshBasicMaterial
          color="#8ea2ff"
          transparent
          opacity={0.38}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={glowRef}>
        <sphereGeometry args={[normalizedBlackHole.eventHorizonRadius * 1.18, 64, 64]} />
        <meshBasicMaterial
          color="#7a8cff"
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={diskRef} rotation={[Math.PI / 2.55, 0.18, 0]}>
        <torusGeometry
          args={[
            (normalizedBlackHole.accretionDiskInnerRadius +
              normalizedBlackHole.accretionDiskOuterRadius) /
              2,
            0.16,
            16,
            180,
          ]}
        />
        <meshBasicMaterial
          color="#ff9d4d"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={innerDiskRef} rotation={[Math.PI / 2.45, -0.1, 0]}>
        <torusGeometry
          args={[normalizedBlackHole.accretionDiskInnerRadius, 0.08, 16, 160]}
        />
        <meshBasicMaterial
          color="#ffe6a3"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.5, 0.15, 0]}>
        <torusGeometry
          args={[normalizedBlackHole.accretionDiskOuterRadius * 0.78, 0.42, 18, 180]}
        />
        <meshBasicMaterial
          color="#ff6b35"
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight intensity={2.2} distance={12} color="#ff9d4d" />

      <Html distanceFactor={12} position={[0, normalizedBlackHole.labelHeight, 0]} center>
        <div className="black-hole-label">{normalizedBlackHole.name}</div>
      </Html>
    </group>
  );
}

function normalizeVector3(value, fallback) {
  if (!Array.isArray(value) || value.length < 3) return fallback;

  return [
    toFiniteNumber(value[0], fallback[0]),
    toFiniteNumber(value[1], fallback[1]),
    toFiniteNumber(value[2], fallback[2]),
  ];
}

function toFiniteNumber(value, fallback) {
  return Number.isFinite(value) ? value : fallback;
}

function toPositiveNumber(value, fallback) {
  const nextValue = toFiniteNumber(value, fallback);
  return nextValue > 0 ? nextValue : fallback;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

