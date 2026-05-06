import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const BASE_FOV = 60;
const MAX_FOV_BOOST = 16;

function getDistortionStrength(telemetry) {
  if (!telemetry) return 0;

  const shear = telemetry.gravityShear || 0;

  switch (telemetry.status) {
    case "event-horizon":
      return 1;
    case "critical":
      return Math.max(0.78, shear);
    case "warning":
      return Math.max(0.48, shear);
    case "gravity-well":
      return Math.max(0.22, shear);
    default:
      return shear * 0.35;
  }
}

export default function BlackHoleCameraDistortion({ telemetry }) {
  const { camera } = useThree();

  useFrame(({ clock }) => {
    if (!camera || typeof camera.fov !== "number") return;

    if (!telemetry) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, BASE_FOV, 0.08);
      camera.updateProjectionMatrix();
      return;
    }

    const time = clock.elapsedTime;
    const strength = THREE.MathUtils.clamp(
      getDistortionStrength(telemetry),
      0,
      1
    );

    const targetFov = BASE_FOV + strength * MAX_FOV_BOOST;

    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.08);
    camera.updateProjectionMatrix();

    if (strength <= 0.05) return;

    const shakeAmount = strength * strength * 0.055;

    camera.position.x += Math.sin(time * 41.7) * shakeAmount;
    camera.position.y += Math.sin(time * 37.2) * shakeAmount * 0.65;
    camera.position.z += Math.cos(time * 33.9) * shakeAmount * 0.45;
  });

  return null;
}
