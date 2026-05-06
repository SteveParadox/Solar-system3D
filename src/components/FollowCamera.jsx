import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function FollowCamera({ targetRef, enabled }) {
  const { camera } = useThree();
  const desiredPosition = useMemo(() => new THREE.Vector3(), []);
  const lookAtPosition = useMemo(() => new THREE.Vector3(), []);
  const cameraOffset = useMemo(() => new THREE.Vector3(0, 3.4, 8.2), []);

  useFrame(() => {
    const target = targetRef.current;
    if (!target || !enabled) return;

    desiredPosition.copy(cameraOffset).applyQuaternion(target.quaternion).add(target.position);
    camera.position.lerp(desiredPosition, 0.075);

    lookAtPosition.copy(target.position);
    camera.lookAt(lookAtPosition);
  });

  return null;
}