import * as THREE from "three";

const LOW_STRESS_LIMIT = 0.34;
const MEDIUM_STRESS_LIMIT = 0.72;

const DEFAULT_BLACK_HOLE_CONFIG = {
  name: "Unknown Singularity",
  position: [0, 0, 0],
  eventHorizonRadius: 1.2,
  gravityRadius: 16,
  warningRadius: 9,
  dangerRadius: 5,
  gravityStrength: 40,
  maxPullAcceleration: 14,
};

export function normalizeBlackHole(blackHole) {
  if (!blackHole) return null;

  const eventHorizonRadius = toPositiveNumber(
    blackHole.eventHorizonRadius,
    DEFAULT_BLACK_HOLE_CONFIG.eventHorizonRadius
  );

  const gravityRadius = Math.max(
    eventHorizonRadius + 0.001,
    toPositiveNumber(blackHole.gravityRadius, DEFAULT_BLACK_HOLE_CONFIG.gravityRadius)
  );

  const warningRadius = clampNumber(
    toPositiveNumber(blackHole.warningRadius, DEFAULT_BLACK_HOLE_CONFIG.warningRadius),
    eventHorizonRadius,
    gravityRadius
  );

  const dangerRadius = clampNumber(
    toPositiveNumber(blackHole.dangerRadius, DEFAULT_BLACK_HOLE_CONFIG.dangerRadius),
    eventHorizonRadius,
    warningRadius
  );

  return {
    ...blackHole,
    name: blackHole.name || DEFAULT_BLACK_HOLE_CONFIG.name,
    position: normalizeVector3Array(blackHole.position, DEFAULT_BLACK_HOLE_CONFIG.position),
    eventHorizonRadius,
    gravityRadius,
    warningRadius,
    dangerRadius,
    gravityStrength: toPositiveNumber(
      blackHole.gravityStrength,
      DEFAULT_BLACK_HOLE_CONFIG.gravityStrength
    ),
    maxPullAcceleration: toPositiveNumber(
      blackHole.maxPullAcceleration,
      DEFAULT_BLACK_HOLE_CONFIG.maxPullAcceleration
    ),
  };
}

export function getBlackHoleCenter(blackHole) {
  const normalized = normalizeBlackHole(blackHole);
  const source = normalized?.position || DEFAULT_BLACK_HOLE_CONFIG.position;
  return new THREE.Vector3(source[0], source[1], source[2]);
}

export function getDefaultBlackHoleSystems() {
  return {
    tidalStress: "low",
    hullStrain: 0,
    gravityShear: 0,
    hullIntegrity: 100,
    hullDamageRate: 0,
  };
}

export function getEmptyBlackHoleTelemetry() {
  return {
    name: null,
    status: "clear",
    captured: false,
    centerDistance: null,
    eventHorizonDistance: null,
    pullStrength: 0,
    ...getDefaultBlackHoleSystems(),
  };
}

export function applyBlackHoleGravity({ ship, shipVelocity, blackHole, delta }) {
  if (!ship || !shipVelocity) return getEmptyBlackHoleTelemetry();

  const normalizedBlackHole = normalizeBlackHole(blackHole);
  if (!normalizedBlackHole) {
    return getEmptyBlackHoleTelemetry();
  }

  const center = getBlackHoleCenter(normalizedBlackHole);
  const toBlackHole = center.clone().sub(ship.position);
  const centerDistance = toBlackHole.length();
  const eventHorizonDistance =
    centerDistance - normalizedBlackHole.eventHorizonRadius;

  if (centerDistance === 0) {
    return {
      ...getEmptyBlackHoleTelemetry(),
      name: normalizedBlackHole.name,
      status: "event-horizon",
      captured: true,
      centerDistance: 0,
      eventHorizonDistance: 0,
      pullStrength: normalizedBlackHole.maxPullAcceleration,
      gravityShear: 1,
    };
  }

  const direction = toBlackHole.normalize();
  const insideGravityWell = centerDistance <= normalizedBlackHole.gravityRadius;

  let pullStrength = 0;

  if (insideGravityWell) {
    const safeDistance = Math.max(
      centerDistance,
      normalizedBlackHole.eventHorizonRadius
    );

    pullStrength = normalizedBlackHole.gravityStrength / (safeDistance * safeDistance);
    pullStrength = Math.min(pullStrength, normalizedBlackHole.maxPullAcceleration);

    shipVelocity.addScaledVector(direction, pullStrength * delta);
  }

  const captured = centerDistance <= normalizedBlackHole.eventHorizonRadius;
  const gravityShear = getGravityShear({
    blackHole: normalizedBlackHole,
    centerDistance,
  });

  return {
    name: normalizedBlackHole.name,
    status: getBlackHoleStatus({
      blackHole: normalizedBlackHole,
      centerDistance,
      captured,
    }),
    captured,
    centerDistance,
    eventHorizonDistance: Math.max(0, eventHorizonDistance),
    pullStrength,
    gravityShear,
  };
}

export function updateBlackHoleStressSystem({
  telemetry,
  previousSystems,
  delta,
}) {
  const systems = previousSystems || getDefaultBlackHoleSystems();

  const gravityShear = telemetry?.gravityShear || 0;
  const captured = Boolean(telemetry?.captured);

  let hullStrain = systems.hullStrain;
  let hullIntegrity = systems.hullIntegrity;

  if (captured) {
    hullStrain = 100;
  } else if (gravityShear > 0.05) {
    const strainGain =
      (gravityShear * 46 + gravityShear * gravityShear * 32) * delta;
    hullStrain += strainGain;
  } else {
    const recoveryRate = 16 * delta;
    hullStrain -= recoveryRate;
  }

  hullStrain = clamp(hullStrain, 0, 100);

  let hullDamageRate = 0;

  if (captured) {
    hullDamageRate = 34;
  } else if (hullStrain >= 85) {
    hullDamageRate = 10;
  } else if (hullStrain >= 70) {
    hullDamageRate = 4.5;
  } else if (hullStrain >= 55 && gravityShear >= 0.75) {
    hullDamageRate = 2.25;
  }

  hullIntegrity = clamp(hullIntegrity - hullDamageRate * delta, 0, 100);

  return {
    tidalStress: getTidalStressLevel({ hullStrain, gravityShear, captured }),
    hullStrain,
    gravityShear,
    hullIntegrity,
    hullDamageRate,
  };
}

export function ejectFromBlackHole({ ship, shipVelocity, blackHole, safePosition }) {
  if (!ship || !shipVelocity) return;

  const normalizedBlackHole = normalizeBlackHole(blackHole);
  const center = getBlackHoleCenter(normalizedBlackHole);
  const fallbackPosition = safePosition || new THREE.Vector3(0, 1, 18);

  ship.position.copy(fallbackPosition);
  ship.lookAt(center);
  shipVelocity.set(0, 0, 0);
}

function getGravityShear({ blackHole, centerDistance }) {
  if (!blackHole || typeof centerDistance !== "number") return 0;

  if (centerDistance >= blackHole.gravityRadius) return 0;
  if (centerDistance <= blackHole.eventHorizonRadius) return 1;

  const usableRange = blackHole.gravityRadius - blackHole.eventHorizonRadius;
  const distanceFromHorizon = centerDistance - blackHole.eventHorizonRadius;

  const normalized = 1 - distanceFromHorizon / usableRange;

  return clamp(normalized * normalized * 1.25, 0, 1);
}

function getTidalStressLevel({ hullStrain, gravityShear, captured }) {
  if (captured) return "critical";

  const combinedStress = Math.max(hullStrain / 100, gravityShear);

  if (combinedStress >= MEDIUM_STRESS_LIMIT) return "critical";
  if (combinedStress >= LOW_STRESS_LIMIT) return "medium";

  return "low";
}

function getBlackHoleStatus({ blackHole, centerDistance, captured }) {
  if (captured) return "event-horizon";
  if (centerDistance <= blackHole.dangerRadius) return "critical";
  if (centerDistance <= blackHole.warningRadius) return "warning";
  if (centerDistance <= blackHole.gravityRadius) return "gravity-well";
  return "clear";
}

function normalizeVector3Array(value, fallback) {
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

function clampNumber(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

