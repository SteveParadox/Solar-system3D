export const DISCOVERY_STATES = {
  UNKNOWN: "unknown",
  DETECTED: "detected",
  SCANNED: "scanned",
  MAPPED: "mapped",
  VISITED: "visited",
  CATALOGUED: "catalogued",
};

const DISCOVERY_ORDER = [
  DISCOVERY_STATES.UNKNOWN,
  DISCOVERY_STATES.DETECTED,
  DISCOVERY_STATES.SCANNED,
  DISCOVERY_STATES.MAPPED,
  DISCOVERY_STATES.VISITED,
  DISCOVERY_STATES.CATALOGUED,
];

export function upgradeDiscoveryState(currentState, nextState) {
  const currentIndex = DISCOVERY_ORDER.indexOf(currentState || DISCOVERY_STATES.UNKNOWN);
  const nextIndex = DISCOVERY_ORDER.indexOf(nextState || DISCOVERY_STATES.UNKNOWN);

  if (nextIndex > currentIndex) return nextState;
  return currentState || DISCOVERY_STATES.UNKNOWN;
}

export function runLongRangeScan({ regionId, curatedSystems = [], generatedSystems = [] }) {
  const revealed = [];

  const candidates = [...curatedSystems, ...generatedSystems]
    .filter((system) => system.regionId === regionId)
    .slice(0, 8);

  candidates.forEach((system) => {
    revealed.push({
      systemId: system.id,
      regionId,
      state: DISCOVERY_STATES.DETECTED,
      summary: system.generated
        ? "Weak long-range signal detected."
        : `Detected ${system.starClass || system.type || "unclassified"} signal.`,
    });
  });

  return {
    scanType: "long-range",
    regionId,
    revealed,
  };
}

export function runRegionScan({ region, hazards = [], routes = [] }) {
  const regionHazards = hazards.filter((hazard) => hazard.regionId === region.id);
  const regionRoutes = routes.filter(
    (route) => route.from === region.id || route.to === region.id
  );

  return {
    scanType: "region",
    regionId: region.id,
    revealedHazards: regionHazards.map((hazard) => ({
      hazardId: hazard.id,
      state: DISCOVERY_STATES.SCANNED,
      summary: hazard.name,
    })),
    revealedRoutes: regionRoutes.map((route) => ({
      routeId: route.id,
      state: DISCOVERY_STATES.SCANNED,
      summary: `${route.status} route`,
    })),
  };
}

export function runDeepScan({ system, requireGravityScanner = false }) {
  if (!system) return null;

  const hasBlackHole = Array.isArray(system.blackHoles) && system.blackHoles.length > 0;

  if (hasBlackHole && requireGravityScanner) {
    return {
      scanType: "deep",
      systemId: system.id,
      blocked: true,
      reason: "Gravity scanner required for black hole classification.",
      state: DISCOVERY_STATES.SCANNED,
    };
  }

  return {
    scanType: "deep",
    systemId: system.id,
    blocked: false,
    state: DISCOVERY_STATES.MAPPED,
    resources: Array.isArray(system.resources) ? system.resources : [],
    anomalies: Array.isArray(system.anomalies) ? system.anomalies : [],
    summary: "Deep scan complete. Route and hazard metadata refined.",
  };
}

export function summarizeDiscovery({ discoveredRegionIds = [], discoveredSystemIds = [], totalRegions = 0, totalSystems = 0 }) {
  return {
    discoveredRegions: discoveredRegionIds.length,
    discoveredSystems: discoveredSystemIds.length,
    totalRegions,
    totalSystems,
  };
}

export function applyScanResults({
  currentDiscoveredSystemIds = [],
  currentDiscoveredRegionIds = [],
  scanResult,
}) {
  if (!scanResult) {
    return {
      discoveredSystemIds: currentDiscoveredSystemIds,
      discoveredRegionIds: currentDiscoveredRegionIds,
    };
  }

  const discoveredSystems = new Set(currentDiscoveredSystemIds);
  const discoveredRegions = new Set(currentDiscoveredRegionIds);

  if (scanResult.regionId) discoveredRegions.add(scanResult.regionId);

  if (Array.isArray(scanResult.revealed)) {
    scanResult.revealed.forEach((entry) => {
      if (entry.systemId) discoveredSystems.add(entry.systemId);
    });
  }

  if (scanResult.systemId) discoveredSystems.add(scanResult.systemId);

  return {
    discoveredSystemIds: Array.from(discoveredSystems),
    discoveredRegionIds: Array.from(discoveredRegions),
  };
}
