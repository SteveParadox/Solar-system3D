import * as THREE from "three";

export function getOrbitalPosition({
  distance = 0,
  orbitSpeed = 0,
  orbitTilt = 0,
  elapsed = 0,
  orbitOffset = 0,
}) {
  const angle = elapsed * orbitSpeed + orbitOffset;

  const position = new THREE.Vector3(
    Math.cos(angle) * distance,
    0,
    Math.sin(angle) * distance
  );

  position.applyEuler(new THREE.Euler(orbitTilt, 0, 0));

  return position;
}

export function getPlanetPosition(planet, elapsed) {
  const position = getOrbitalPosition({
    distance: planet?.distance || 0,
    orbitSpeed: planet?.orbitSpeed || 0,
    orbitTilt: planet?.orbitTilt || 0,
    elapsed,
  });

  return {
    x: position.x,
    y: position.y,
    z: position.z,
  };
}

export function getMoonPosition(moon, elapsed) {
  const position = getOrbitalPosition({
    distance: moon?.distance || 0,
    orbitSpeed: moon?.orbitSpeed || 0,
    orbitTilt: moon?.orbitTilt || 0,
    elapsed,
    orbitOffset: moon?.orbitOffset || 0,
  });

  return {
    x: position.x,
    y: position.y,
    z: position.z,
  };
}

export function getOrbitPoints(radius, segments = 180) {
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
    .getPoints(segments)
    .map((point) => new THREE.Vector3(point.x, 0, point.y));
}

export function getOrbitRotation(orbitTilt = 0) {
  return [orbitTilt, 0, 0];
}

