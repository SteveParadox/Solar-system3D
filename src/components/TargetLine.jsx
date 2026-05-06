import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getTargetCenter, getTargetPlanet } from "../utils/navigation";

export default function TargetLine({ shipRef, planets, targetPlanetName, elapsed }) {
  const lineRef = useRef(null);
  const geometry = useMemo(() => new THREE.BufferGeometry(), []);
  const positions = useMemo(() => new Float32Array(6), []);

  useEffect(() => {
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return () => geometry.dispose();
  }, [geometry, positions]);

  useFrame(() => {
    const ship = shipRef.current;
    const targetPlanet = getTargetPlanet(planets, targetPlanetName);
    const line = lineRef.current;

    if (!ship || !targetPlanet || !line) {
      if (line) line.visible = false;
      return;
    }

    const targetCenter = getTargetCenter(targetPlanet, elapsed);
    if (!targetCenter) {
      line.visible = false;
      return;
    }

    positions[0] = ship.position.x;
    positions[1] = ship.position.y;
    positions[2] = ship.position.z;
    positions[3] = targetCenter.x;
    positions[4] = targetCenter.y;
    positions[5] = targetCenter.z;

    geometry.attributes.position.needsUpdate = true;
    geometry.computeBoundingSphere();
    line.visible = true;
  });

  return (
    <line ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color="#85b7ff" transparent opacity={0.65} />
    </line>
  );
}