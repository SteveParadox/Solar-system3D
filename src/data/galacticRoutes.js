import { STAR_ROUTES } from "./starSystems";

export const GALACTIC_ROUTES = [
  {
    id: "gr-local-orion",
    from: "local-bubble",
    to: "orion-arm",
    status: "stable",
    distanceLy: 12,
    fuelCost: 24,
    requiredWarpRange: 12,
    hazardRisk: "low",
    unlockRequirement: null,
  },
  {
    id: "gr-orion-perseus",
    from: "orion-arm",
    to: "perseus-arm",
    status: "risky",
    distanceLy: 19,
    fuelCost: 39,
    requiredWarpRange: 20,
    hazardRisk: "medium",
    unlockRequirement: null,
  },
  {
    id: "gr-orion-sagittarius",
    from: "orion-arm",
    to: "sagittarius-arm",
    status: "risky",
    distanceLy: 21,
    fuelCost: 42,
    requiredWarpRange: 22,
    hazardRisk: "high",
    unlockRequirement: null,
  },
  {
    id: "gr-sagittarius-core",
    from: "sagittarius-arm",
    to: "galactic-core",
    status: "restricted",
    distanceLy: 28,
    fuelCost: 56,
    requiredWarpRange: 28,
    hazardRisk: "extreme",
    unlockRequirement: "Core Shielding",
  },
  {
    id: "gr-core-dark-rift",
    from: "galactic-core",
    to: "dark-rift",
    status: "unstable",
    distanceLy: 17,
    fuelCost: 37,
    requiredWarpRange: 20,
    hazardRisk: "high",
    unlockRequirement: "Gravity Scanner",
  },
  {
    id: "gr-perseus-outer-rim",
    from: "perseus-arm",
    to: "outer-rim",
    status: "risky",
    distanceLy: 24,
    fuelCost: 45,
    requiredWarpRange: 24,
    hazardRisk: "medium",
    unlockRequirement: null,
  },
  {
    id: "gr-outer-magellanic",
    from: "outer-rim",
    to: "magellanic-approach",
    status: "locked",
    distanceLy: 39,
    fuelCost: 74,
    requiredWarpRange: 40,
    hazardRisk: "extreme",
    unlockRequirement: "Extragalactic Warp Drive",
  },
  {
    id: "gr-scutum-norma",
    from: "scutum-centaurus-arm",
    to: "norma-arm",
    status: "locked",
    distanceLy: 26,
    fuelCost: 50,
    requiredWarpRange: 26,
    hazardRisk: "high",
    unlockRequirement: "Warp Stabilizer Mk-II",
  },
  {
    id: "gr-local-dark-rift",
    from: "local-bubble",
    to: "dark-rift",
    status: "anomaly",
    distanceLy: 31,
    fuelCost: 61,
    requiredWarpRange: 32,
    hazardRisk: "high",
    unlockRequirement: "Anomaly Route Solver",
  },
];

export { STAR_ROUTES };

export function getRouteStatusLabel(status) {
  switch (status) {
    case "stable":
      return "Stable";
    case "risky":
      return "Risky";
    case "unstable":
      return "Unstable";
    case "locked":
      return "Locked";
    case "restricted":
      return "Restricted";
    case "anomaly":
      return "Anomaly";
    default:
      return "Unknown";
  }
}

export function getRoutesForNode(routeList, nodeId) {
  return routeList.filter((route) => route.from === nodeId || route.to === nodeId);
}

export function getOtherRouteNode(route, nodeId) {
  if (route.from === nodeId) return route.to;
  if (route.to === nodeId) return route.from;
  return null;
}
