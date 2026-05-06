import { GALACTIC_REGIONS } from "./galacticRegions";

export const GALAXY_MAP_MODES = {
  GALAXY: "galaxy",
  REGION: "region",
  SYSTEM: "system",
};

export const MILKY_WAY_GALAXY = {
  id: "milky-way",
  name: "Milky Way",
  type: "barred-spiral-galaxy",
  description:
    "Layered exploration model with curated sectors, procedural background systems, and route planning scaffolding.",
  mapCenter: { x: 50, y: 50 },
  mapRadius: 46,
  defaultRegionId: "local-bubble",
  defaultSystemId: "sol",
  proceduralSeed: 35901,
  mapModes: Object.values(GALAXY_MAP_MODES),
  regions: GALACTIC_REGIONS,
};
