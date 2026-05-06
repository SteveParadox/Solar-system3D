export function formatSpeed(speed) {
  if (typeof speed !== "number") return "0.0 km/s";
  return `${speed.toFixed(1)} km/s`;
}

export function formatDistance(distance) {
  if (typeof distance !== "number") return "--";
  return `${Math.max(0, distance).toFixed(2)} sim units`;
}

export function formatApproachSpeed(speed) {
  if (typeof speed !== "number") return "--";
  return `${Math.max(0, speed).toFixed(1)} km/s`;
}

export function formatAlignment(alignment) {
  if (typeof alignment !== "number") return "--";
  return `${Math.round(Math.max(0, alignment) * 100)}%`;
}

export function formatMissionProgress(progress) {
  if (typeof progress !== "number") return "0%";
  return `${Math.round(Math.max(0, Math.min(1, progress)) * 100)}%`;
}

export function formatBlackHoleDistance(distance) {
  if (typeof distance !== "number") return "--";
  return `${Math.max(0, distance).toFixed(2)} sim units`;
}

export function formatPullStrength(pullStrength) {
  if (typeof pullStrength !== "number") return "--";
  return `${pullStrength.toFixed(2)} pull`;
}

export function formatPercent(value) {
  if (typeof value !== "number") return "--";
  return `${Math.round(Math.max(0, Math.min(100, value)))}%`;
}

export function formatGravityShear(value) {
  if (typeof value !== "number") return "--";
  return value.toFixed(2);
}

export function formatTidalStress(value) {
  if (!value) return "Low";

  switch (value) {
    case "critical":
      return "Critical";
    case "medium":
      return "Medium";
    default:
      return "Low";
  }
}

