import * as THREE from "three";
import { getPlanetPosition } from "./orbital";

const LOCKED_ALIGNMENT = 0.92;
const ALIGNING_ALIGNMENT = 0.58;

export function getTargetPlanet(planets, targetPlanetName) {
  if (!targetPlanetName) return null;
  const safePlanets = Array.isArray(planets) ? planets : [];
  return safePlanets.find((planet) => planet.name === targetPlanetName) || null;
}

export function getTargetCenter(targetPlanet, elapsed) {
  if (!targetPlanet) return null;

  const position = getPlanetPosition(targetPlanet, elapsed);
  return new THREE.Vector3(position.x, position.y, position.z);
}

export function getNavigationData({ ship, targetPlanet, elapsed }) {
  if (!ship || !targetPlanet) {
    return {
      targetPlanet: null,
      targetDistance: null,
      surfaceDistance: null,
      alignment: null,
      status: "no-target",
    };
  }

  const targetCenter = getTargetCenter(targetPlanet, elapsed);
  const toTarget = targetCenter.clone().sub(ship.position);
  const targetDistance = toTarget.length();
  const surfaceDistance = Math.max(0, targetDistance - targetPlanet.radius);

  const directionToTarget = toTarget.clone().normalize();
  const shipForward = new THREE.Vector3();
  ship.getWorldDirection(shipForward);

  const alignment = THREE.MathUtils.clamp(shipForward.dot(directionToTarget), -1, 1);

  return {
    targetPlanet: targetPlanet.name,
    targetDistance,
    surfaceDistance,
    alignment,
    status: getNavigationStatus(alignment),
  };
}

export function applyHeadingAssist({ ship, targetPlanet, elapsed, delta }) {
  if (!ship || !targetPlanet) return;

  const targetCenter = getTargetCenter(targetPlanet, elapsed);
  if (!targetCenter) return;

  const direction = targetCenter.clone().sub(ship.position);
  if (direction.lengthSq() === 0) return;

  direction.normalize();

  const currentPosition = ship.position.clone();
  const lookAtMatrix = new THREE.Matrix4();
  const targetQuaternion = new THREE.Quaternion();

  lookAtMatrix.lookAt(currentPosition, currentPosition.clone().add(direction), ship.up);
  targetQuaternion.setFromRotationMatrix(lookAtMatrix);

  ship.quaternion.slerp(targetQuaternion, Math.min(1, delta * 0.9));
}

function getNavigationStatus(alignment) {
  if (alignment >= LOCKED_ALIGNMENT) return "locked";
  if (alignment >= ALIGNING_ALIGNMENT) return "aligning";
  return "off-course";
}
