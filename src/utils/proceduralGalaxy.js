const DEFAULT_STAR_TYPE_WEIGHTS = [
  { type: "yellow-dwarf", weight: 24 },
  { type: "red-dwarf", weight: 36 },
  { type: "orange-dwarf", weight: 16 },
  { type: "white-dwarf", weight: 10 },
  { type: "blue-white", weight: 6 },
  { type: "neutron", weight: 4 },
  { type: "anomalous", weight: 4 },
];

const DANGER_TIERS = ["low", "medium", "high", "extreme", "unknown"];

export function generateProceduralGalaxySystems({
  regions = [],
  seed = 35901,
  systemsPerRegion = 18,
  discoveredRatio = 0.12,
}) {
  const generatedByRegion = {};

  regions.forEach((region, regionIndex) => {
    generatedByRegion[region.id] = generateProceduralSystemsForRegion({
      region,
      seed: `${seed}-${region.id}-${regionIndex}`,
      count: resolveRegionCount(region, systemsPerRegion),
      discoveredRatio,
    });
  });

  return generatedByRegion;
}

export function generateProceduralSystemsForRegion({
  region,
  seed,
  count = 12,
  discoveredRatio = 0.12,
}) {
  const rng = createSeededRng(seed);
  const systems = [];

  for (let index = 0; index < count; index += 1) {
    const starType = weightedPick(DEFAULT_STAR_TYPE_WEIGHTS, rng);
    const discovered = rng() < discoveredRatio && !region?.lockedReason;

    const id = `gen-${region.id}-${index}`;
    const dangerLevel = pickDangerLevel(region, rng);

    systems.push({
      id,
      generated: true,
      regionId: region.id,
      name: discovered ? `Survey Node ${index + 1}` : "Unclassified Signal",
      starType,
      dangerLevel,
      discovered,
      scanLevel: discovered ? "detected" : "unknown",
      x: 8 + rng() * 84,
      y: 8 + rng() * 84,
      distanceFromSol: Math.max(4, region.recommendedWarpRange + rng() * 28),
      description: discovered
        ? `Procedural background system near ${region.name}.`
        : "Long-range ping with incomplete classification.",
    });
  }

  return systems;
}

export function createSeededRng(seedInput) {
  let hash = 2166136261;
  const seedString = String(seedInput);

  for (let i = 0; i < seedString.length; i += 1) {
    hash ^= seedString.charCodeAt(i);
    hash +=
      (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }

  return function seededRandom() {
    hash += 0x6d2b79f5;
    let t = Math.imul(hash ^ (hash >>> 15), 1 | hash);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function weightedPick(weightedItems, rng) {
  const total = weightedItems.reduce((sum, item) => sum + item.weight, 0);
  const roll = rng() * total;

  let cursor = 0;
  for (const item of weightedItems) {
    cursor += item.weight;
    if (roll <= cursor) return item.type;
  }

  return weightedItems[weightedItems.length - 1]?.type || "unknown";
}

function resolveRegionCount(region, fallbackCount) {
  const density = region?.visualTheme?.starDensity;
  if (!Number.isFinite(density)) return fallbackCount;

  const scaled = Math.round(fallbackCount * (0.7 + density));
  return Math.max(6, Math.min(36, scaled));
}

function pickDangerLevel(region, rng) {
  const base = region?.dangerLevel;
  if (!base) return "medium";

  const baseIndex = Math.max(0, DANGER_TIERS.indexOf(base));
  const jitter = rng() < 0.22 ? 1 : rng() < 0.44 ? -1 : 0;
  const index = Math.max(0, Math.min(DANGER_TIERS.length - 1, baseIndex + jitter));

  return DANGER_TIERS[index];
}
