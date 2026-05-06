import { useMemo } from "react";
import { getOrbitPoints, getOrbitRotation } from "../utils/orbital";

export default function OrbitRing({ radius, orbitTilt = 0 }) {
  const points = useMemo(() => getOrbitPoints(radius, 180), [radius]);

  return (
    <line rotation={getOrbitRotation(orbitTilt)}>
      <bufferGeometry setFromPoints={points} />
      <lineBasicMaterial color="#ffffff" transparent opacity={0.14} />
    </line>
  );
}
