import { useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function Sun() {
  const innerGlowRef = useRef(null);
  const outerCoronaRef = useRef(null);
  const flareRingOneRef = useRef(null);
  const flareRingTwoRef = useRef(null);
  const heatZoneRef = useRef(null);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;

    if (innerGlowRef.current) {
      const pulse = 1 + Math.sin(time * 2.4) * 0.025;
      innerGlowRef.current.scale.setScalar(pulse);
    }

    if (outerCoronaRef.current) {
      const pulse = 1 + Math.sin(time * 1.35) * 0.045;
      outerCoronaRef.current.scale.setScalar(pulse);
      outerCoronaRef.current.rotation.y += delta * 0.06;
    }

    if (flareRingOneRef.current) {
      flareRingOneRef.current.rotation.z += delta * 0.18;
      flareRingOneRef.current.rotation.x += delta * 0.035;
    }

    if (flareRingTwoRef.current) {
      flareRingTwoRef.current.rotation.z -= delta * 0.12;
      flareRingTwoRef.current.rotation.y += delta * 0.04;
    }

    if (heatZoneRef.current) {
      const pulse = 1 + Math.sin(time * 0.85) * 0.018;
      heatZoneRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      {/* Main sunlight with falloff */}
      <pointLight
        intensity={11}
        distance={115}
        decay={1.55}
        color="#ffd27a"
      />

      {/* Soft ambient warmth near the sun */}
      <pointLight
        intensity={2.4}
        distance={35}
        decay={2}
        color="#ff8f3d"
      />

      {/* Heat danger zone visual */}
      <mesh ref={heatZoneRef}>
        <sphereGeometry args={[4.8, 64, 64]} />
        <meshBasicMaterial
          color="#ff6b35"
          transparent
          opacity={0.035}
          depthWrite={false}
        />
      </mesh>

      {/* Outer corona glow */}
      <mesh ref={outerCoronaRef}>
        <sphereGeometry args={[3.15, 64, 64]} />
        <meshBasicMaterial
          color="#ff7a2f"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Inner glow sphere */}
      <mesh ref={innerGlowRef}>
        <sphereGeometry args={[2.45, 64, 64]} />
        <meshBasicMaterial
          color="#ffb347"
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>

      {/* Sun core */}
      <mesh>
        <sphereGeometry args={[2, 96, 96]} />
        <meshBasicMaterial color="#ffca5c" />
      </mesh>

      {/* Bright inner core */}
      <mesh>
        <sphereGeometry args={[1.72, 96, 96]} />
        <meshBasicMaterial
          color="#fff1a8"
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>

      {/* Rotating solar flare ring 1 */}
      <mesh ref={flareRingOneRef} rotation={[Math.PI / 2.25, 0.2, 0]}>
        <torusGeometry args={[2.72, 0.035, 12, 180]} />
        <meshBasicMaterial
          color="#ffdf7e"
          transparent
          opacity={0.72}
          depthWrite={false}
        />
      </mesh>

      {/* Rotating solar flare ring 2 */}
      <mesh ref={flareRingTwoRef} rotation={[Math.PI / 2.65, -0.25, 0]}>
        <torusGeometry args={[2.95, 0.028, 12, 180]} />
        <meshBasicMaterial
          color="#ff8748"
          transparent
          opacity={0.48}
          depthWrite={false}
        />
      </mesh>

      {/* Extra faint corona shell */}
      <mesh>
        <sphereGeometry args={[3.85, 64, 64]} />
        <meshBasicMaterial
          color="#ff9a3d"
          transparent
          opacity={0.045}
          depthWrite={false}
        />
      </mesh>

      <Html distanceFactor={16} position={[0, 3.6, 0]} center>
        <div className="sun-label">Solar Core</div>
      </Html>
    </group>
  );
}