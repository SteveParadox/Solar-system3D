import * as THREE from "three";
import { getPlanetPosition } from "./orbital";

const SHIP_RADIUS = 0.45;
const WARNING_SURFACE_DISTANCE = 2.4;
const DANGER_SURFACE_DISTANCE = 1.1;
const DANGEROUS_APPROACH_SPEED = 240;

export function clampVectorLength(vector, maxLength) {
  if (vector.lengthSq() > maxLength * maxLength) {
    vector.setLength(maxLength);
  }

  return vector;
}

export function getNearestPlanetProximity({ shipPosition, shipVelocity, planets, elapsed, collisionPlanet }) {
  const safePlanets = Array.isArray(planets) ? planets : [];
  let nearest = null;

  for (const planet of safePlanets) {
    const planetPosition = getPlanetPosition(planet, elapsed);
    const planetCenter = new THREE.Vector3(planetPosition.x, planetPosition.y, planetPosition.z);
    const centerDistance = shipPosition.distanceTo(planetCenter);
    const surfaceDistance = Math.max(0, centerDistance - planet.radius - SHIP_RADIUS);

    if (!nearest || surfaceDistance < nearest.surfaceDistance) {
      const directionToPlanet = planetCenter.clone().sub(shipPosition).normalize();
      const approachSpeed = Math.max(0, shipVelocity.dot(directionToPlanet) * 100);

      nearest = {
        nearestPlanet: planet.name,
        centerDistance,
        surfaceDistance,
        approachSpeed,
        collisionPlanet,
        status: getProximityStatus({ surfaceDistance, approachSpeed, collisionPlanet }),
      };
    }
  }

  return nearest;
}

export function resolvePlanetCollisions({ ship, shipVelocity, planets, elapsed }) {
  const safePlanets = Array.isArray(planets) ? planets : [];
  let collisionPlanet = null;

  for (const planet of safePlanets) {
    const planetPosition = getPlanetPosition(planet, elapsed);
    const planetCenter = new THREE.Vector3(planetPosition.x, planetPosition.y, planetPosition.z);
    const collisionDistance = planet.radius + SHIP_RADIUS;
    const distance = ship.position.distanceTo(planetCenter);

    if (distance >= collisionDistance) continue;

    const pushDirection = ship.position.clone().sub(planetCenter);

    if (pushDirection.lengthSq() === 0) {
      pushDirection.set(1, 0, 0);
    } else {
      pushDirection.normalize();
    }

    ship.position.copy(planetCenter).add(pushDirection.multiplyScalar(collisionDistance));

    const inwardVelocity = shipVelocity.dot(pushDirection);

    if (inwardVelocity < 0) {
      shipVelocity.addScaledVector(pushDirection, -inwardVelocity);
    }

    shipVelocity.multiplyScalar(0.35);
    collisionPlanet = planet.name;
  }

  return collisionPlanet;
}

function getProximityStatus({ surfaceDistance, approachSpeed, collisionPlanet }) {
  if (collisionPlanet) return "collision";

  if (surfaceDistance <= DANGER_SURFACE_DISTANCE && approachSpeed >= DANGEROUS_APPROACH_SPEED) {
    return "danger";
  }

  if (surfaceDistance <= WARNING_SURFACE_DISTANCE) {
    return "warning";
  }

  return "clear";
}
