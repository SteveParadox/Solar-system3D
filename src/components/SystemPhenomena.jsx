import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { getSystemFeatureProfile, RESOURCE_CATALOG } from "../data/gameSystems";

export default function SystemPhenomena({ activeSystem, elapsed, probes = [] }) {
  const profile = useMemo(
    () => getSystemFeatureProfile(activeSystem?.id),
    [activeSystem?.id]
  );

  return (
    <>
      {(profile.pulsars || []).map((pulsar) => (
        <Pulsar key={pulsar.id} pulsar={pulsar} elapsed={elapsed} />
      ))}

      {(profile.wormholes || []).map((wormhole) => (
        <Wormhole key={wormhole.id} wormhole={wormhole} elapsed={elapsed} />
      ))}

      {(profile.anomalies || []).map((anomaly) => (
        <AnomalyObject key={anomaly.id} anomaly={anomaly} elapsed={elapsed} />
      ))}

      {(profile.comets || []).map((comet) => (
        <Comet key={comet.id} comet={comet} elapsed={elapsed} />
      ))}

      {(profile.megastructures || []).map((structure) => (
        <Megastructure key={structure.id} structure={structure} elapsed={elapsed} />
      ))}

      {(profile.miningSites || []).map((site) => (
        <MiningSite key={site.id} site={site} elapsed={elapsed} />
      ))}

      {probes.map((probe, index) => (
        <ProbeMarker key={probe.id} probe={probe} index={index} elapsed={elapsed} />
      ))}
    </>
  );
}

function Pulsar({ pulsar, elapsed }) {
  const groupRef = useRef(null);
  const beamRef = useRef(null);
  const countdown = Math.max(1, Math.ceil((pulsar.pulseInterval || 8) - (elapsed % (pulsar.pulseInterval || 8))));

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * (pulsar.spinRate || 1.2);

    if (beamRef.current) {
      const pulse = 0.42 + Math.sin(elapsed * Math.PI * 2 / (pulsar.pulseInterval || 8)) * 0.18;
      beamRef.current.opacity = Math.max(0.14, pulse);
    }
  });

  return (
    <group ref={groupRef} position={pulsar.position || [0, 0, 0]}>
      <pointLight intensity={2.4} distance={32} color="#9fd7ff" />

      <mesh>
        <sphereGeometry args={[0.72, 48, 48]} />
        <meshBasicMaterial color="#eaf7ff" />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.25, 48, 48]} />
        <meshBasicMaterial color="#6ecbff" transparent opacity={0.12} depthWrite={false} />
      </mesh>

      <group>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[(pulsar.beamLength || 32) * 0.25, 0, 0]}>
          <coneGeometry args={[2.2, pulsar.beamLength || 32, 32, 1, true]} />
          <meshBasicMaterial
            ref={beamRef}
            color="#8bd8ff"
            transparent
            opacity={0.26}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 2]} position={[-(pulsar.beamLength || 32) * 0.25, 0, 0]}>
          <coneGeometry args={[2.2, pulsar.beamLength || 32, 32, 1, true]} />
          <meshBasicMaterial
            color="#8bd8ff"
            transparent
            opacity={0.26}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <Html distanceFactor={15} position={[0, 2.3, 0]} center>
        <div className="phenomena-label phenomena-pulsar">
          <strong>{pulsar.name}</strong>
          <span>Pulse in {countdown}s</span>
        </div>
      </Html>
    </group>
  );
}

function Wormhole({ wormhole, elapsed }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z += delta * 0.22;
    groupRef.current.rotation.y += delta * 0.08;
  });

  const pulse = 1 + Math.sin(elapsed * 2.2) * 0.06;

  return (
    <group ref={groupRef} position={wormhole.position || [0, 0, 0]} scale={pulse}>
      <pointLight intensity={1.6} distance={18} color="#b88cff" />
      <mesh>
        <torusGeometry args={[1.45, 0.12, 18, 128]} />
        <meshBasicMaterial color="#c7a6ff" transparent opacity={0.86} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.035, 10, 100]} />
        <meshBasicMaterial color="#72f5ff" transparent opacity={0.58} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.05, 40, 40]} />
        <meshBasicMaterial color="#5a2d92" transparent opacity={0.2} depthWrite={false} />
      </mesh>

      <Html distanceFactor={12} position={[0, 2.15, 0]} center>
        <div className="phenomena-label phenomena-wormhole">
          <strong>{wormhole.name}</strong>
          <span>{wormhole.stability}% stable</span>
        </div>
      </Html>
    </group>
  );
}

function AnomalyObject({ anomaly, elapsed }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x += delta * 0.18;
    groupRef.current.rotation.y -= delta * 0.24;
  });

  return (
    <group ref={groupRef} position={anomaly.position || [0, 0, 0]}>
      <pointLight intensity={1.2} distance={14} color="#ff87d8" />
      <mesh scale={1 + Math.sin(elapsed * 1.8) * 0.08}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color="#ff92d2"
          emissive="#6c1852"
          emissiveIntensity={0.72}
          roughness={0.35}
          metalness={0.18}
          transparent
          opacity={0.72}
        />
      </mesh>
      <mesh>
        <torusGeometry args={[1.55, 0.025, 8, 96]} />
        <meshBasicMaterial color="#ffd1f0" transparent opacity={0.55} />
      </mesh>

      <Html distanceFactor={12} position={[0, 1.85, 0]} center>
        <div className="phenomena-label phenomena-anomaly">
          <strong>{anomaly.name}</strong>
          <span>{anomaly.type}</span>
        </div>
      </Html>
    </group>
  );
}

function Comet({ comet, elapsed }) {
  const angle = elapsed * 0.065;
  const radius = comet.orbitRadius || 32;
  const x = Math.cos(angle) * radius * (comet.eccentricity || 0.72);
  const z = Math.sin(angle) * radius;
  const y = Math.sin(angle * 1.7) * 1.6;
  const tailRotation = Math.atan2(z, x) + Math.PI / 2;

  return (
    <group position={[x, y, z]}>
      <mesh>
        <sphereGeometry args={[0.26, 24, 24]} />
        <meshStandardMaterial color="#ecfbff" emissive="#73ddff" emissiveIntensity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, tailRotation]} position={[-Math.cos(angle) * 1.1, 0, -Math.sin(angle) * 1.1]}>
        <coneGeometry args={[0.8, 3.8, 32, 1, true]} />
        <meshBasicMaterial
          color={comet.tailColor || "#d9f5ff"}
          transparent
          opacity={0.28}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Html distanceFactor={14} position={[0, 0.8, 0]} center>
        <div className="phenomena-label phenomena-comet">
          <strong>{comet.name}</strong>
          <span>{RESOURCE_CATALOG[comet.resource]?.label || "ice"} trace</span>
        </div>
      </Html>
    </group>
  );
}

function Megastructure({ structure, elapsed }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.035;
  });

  return (
    <group ref={groupRef} position={structure.position || [0, 0, 0]} scale={structure.scale || 1}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.08, 12, 160]} />
        <meshStandardMaterial color="#d7d2ff" metalness={0.7} roughness={0.22} emissive="#3a2d7c" emissiveIntensity={0.25} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.35, 0.04, 8, 96]} />
        <meshStandardMaterial color="#9fd7ff" metalness={0.55} roughness={0.22} />
      </mesh>
      <mesh scale={0.22 + Math.sin(elapsed * 1.2) * 0.02}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#f4f7ff" transparent opacity={0.8} />
      </mesh>
      <Html distanceFactor={16} position={[0, 3.2, 0]} center>
        <div className="phenomena-label phenomena-mega">
          <strong>{structure.name}</strong>
          <span>{structure.type}</span>
        </div>
      </Html>
    </group>
  );
}

function MiningSite({ site, elapsed }) {
  const resource = RESOURCE_CATALOG[site.resource];

  return (
    <group position={site.position || [0, 0, 0]}>
      <mesh rotation={[elapsed * 0.3, elapsed * 0.18, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#ffd37a"
          emissive="#4f2d00"
          emissiveIntensity={0.3}
          metalness={0.25}
          roughness={0.4}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.4, 24, 24]} />
        <meshBasicMaterial color="#ffd37a" transparent opacity={0.055} depthWrite={false} />
      </mesh>
      <Html distanceFactor={11} position={[0, 0.85, 0]} center>
        <div className="phenomena-label phenomena-mine">
          <strong>{site.name}</strong>
          <span>{resource?.label || site.resource}</span>
        </div>
      </Html>
    </group>
  );
}

function ProbeMarker({ probe, index, elapsed }) {
  const angle = elapsed * 0.42 + index * 1.4;
  const radius = 11 + index * 1.8;

  return (
    <group position={[Math.cos(angle) * radius, 1.4 + Math.sin(angle * 0.8), Math.sin(angle) * radius]}>
      <mesh>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshBasicMaterial color="#a8ffd0" />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.35, 0.012, 6, 32]} />
        <meshBasicMaterial color="#a8ffd0" transparent opacity={0.72} />
      </mesh>
      <Html distanceFactor={10} position={[0, 0.5, 0]} center>
        <div className="phenomena-label phenomena-probe">
          <strong>{probe.type}</strong>
          <span>{probe.status}</span>
        </div>
      </Html>
    </group>
  );
}
