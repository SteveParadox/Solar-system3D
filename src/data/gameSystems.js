export const SAVE_KEY = "space-simulator-progress-v2";

export const DISCOVERY_STATES_EXTENDED = {
  UNKNOWN: "unknown",
  DETECTED: "detected",
  SCANNED: "scanned",
  MAPPED: "mapped",
  VISITED: "visited",
  CATALOGUED: "catalogued",
};

export const DISCOVERY_STATE_LABELS = {
  unknown: "Unknown",
  detected: "Detected",
  scanned: "Scanned",
  mapped: "Mapped",
  visited: "Visited",
  catalogued: "Catalogued",
};

const DISCOVERY_ORDER = [
  "unknown",
  "detected",
  "scanned",
  "mapped",
  "visited",
  "catalogued",
];

export const INITIAL_SHIP_SYSTEMS = {
  fuel: 120,
  maxFuel: 120,
  hull: 100,
  heat: 18,
  radiation: 0,
  oxygen: 100,
  shield: 100,
  power: {
    engines: 34,
    scanners: 33,
    shields: 33,
  },
  cargoCapacity: 80,
  cargo: {
    "water-ice": 8,
    "industrial-metals": 6,
  },
  scannerRange: 12,
  warpRange: 12,
  warpCoreStability: 94,
  credits: 1200,
  reputation: {
    "Earth Federation": 12,
    "Scientific Coalition": 8,
    "Outer Rim Miners": 4,
    "Deep-Space Cartographers": 6,
    "Independent Traders": 3,
    "AI Probe Network": 2,
    "Unknown Ancient Builders": 0,
  },
  upgrades: ["Warp Drive I", "Survey Scanner", "Basic Shield Grid"],
};

export const SCANNER_TYPES = [
  {
    id: "star",
    label: "Star Scanner",
    state: "detected",
    powerCost: 3,
    upgrade: "Survey Scanner",
    summary: "Classifies stellar type, flare risk, and route beacon drift.",
  },
  {
    id: "planet",
    label: "Planet Scanner",
    state: "scanned",
    powerCost: 5,
    upgrade: "Survey Scanner",
    summary: "Reveals atmosphere, gravity, surface hazards, moons, and resources.",
  },
  {
    id: "resource",
    label: "Resource Scanner",
    state: "scanned",
    powerCost: 6,
    upgrade: "Mineral Spectrometer",
    summary: "Identifies mineable deposits in asteroids, moons, and ring debris.",
  },
  {
    id: "anomaly",
    label: "Anomaly Scanner",
    state: "mapped",
    powerCost: 8,
    upgrade: "Anomaly Route Solver",
    summary: "Stabilizes strange signals, impossible objects, and hidden routes.",
  },
  {
    id: "gravity",
    label: "Gravity Scanner",
    state: "mapped",
    powerCost: 9,
    upgrade: "Gravity Scanner",
    summary: "Maps black holes, slingshot vectors, mass shadows, and route bending.",
  },
  {
    id: "life",
    label: "Life-Sign Scanner",
    state: "mapped",
    powerCost: 7,
    upgrade: "Bio-Signature Suite",
    summary: "Searches ocean worlds, stations, and wreckage for biological signatures.",
  },
  {
    id: "radiation",
    label: "Radiation Scanner",
    state: "scanned",
    powerCost: 6,
    upgrade: "Radiation Baffle",
    summary: "Forecasts pulsar beams, flare windows, and shield drain.",
  },
];

export const RESOURCE_CATALOG = {
  "water-ice": { label: "Ice", value: 5, mass: 1 },
  "industrial-metals": { label: "Iron", value: 7, mass: 1 },
  "nickel-iron": { label: "Nickel", value: 9, mass: 1 },
  titanium: { label: "Titanium", value: 16, mass: 1 },
  "helium-3": { label: "Helium-3", value: 22, mass: 1 },
  uranium: { label: "Uranium", value: 26, mass: 1 },
  "rare-gases": { label: "Rare Gases", value: 18, mass: 1 },
  "rare-crystals": { label: "Rare Crystals", value: 32, mass: 1 },
  "dark-matter-sample": { label: "Dark Matter Sample", value: 58, mass: 2 },
  "exotic-particles": { label: "Exotic Matter", value: 64, mass: 2 },
  "ancient-alloy": { label: "Ancient Alloy", value: 75, mass: 2 },
  "photonic-crystals": { label: "Photonic Crystals", value: 35, mass: 1 },
  "nebula-gas": { label: "Nebula Gas", value: 20, mass: 1 },
  "trace-exotics": { label: "Trace Exotics", value: 45, mass: 2 },
  "volatile-organics": { label: "Volatile Organics", value: 18, mass: 1 },
  "cryogenic-ice": { label: "Cryogenic Ice", value: 14, mass: 1 },
  "abandoned-tech": { label: "Abandoned Tech", value: 48, mass: 2 },
  "xray-spectra": { label: "X-Ray Spectra", value: 34, mass: 0 },
  "gravitic-data": { label: "Gravitic Data", value: 46, mass: 0 },
  "charged-particles": { label: "Charged Particles", value: 15, mass: 1 },
  "ionized-gases": { label: "Ionized Gases", value: 17, mass: 1 },
  "high-energy-particles": { label: "High-Energy Particles", value: 38, mass: 1 },
  "protostar-samples": { label: "Protostar Samples", value: 42, mass: 1 },
};

export const UPGRADE_CATALOG = [
  {
    id: "warp-2",
    name: "Warp Drive II",
    category: "Warp drive",
    cost: 650,
    resources: { "helium-3": 2, "industrial-metals": 4 },
    effects: { warpRange: 22, maxFuel: 150 },
    description: "Extends nearby-star jumps into the wider Orion and Perseus corridors.",
  },
  {
    id: "warp-stabilizer",
    name: "Warp Stabilizer Mk-II",
    category: "Warp drive",
    cost: 900,
    resources: { "rare-crystals": 2, titanium: 3 },
    effects: { warpCoreStability: 12 },
    description: "Reduces failed-jump risk on unstable or anomaly routes.",
  },
  {
    id: "gravity-scanner",
    name: "Gravity Scanner",
    category: "Scanner",
    cost: 720,
    resources: { "gravitic-data": 1, "industrial-metals": 5 },
    effects: { scannerRange: 8 },
    description: "Classifies black holes, gravity mirrors, slingshot vectors, and route bending.",
  },
  {
    id: "deep-scanner",
    name: "Deep Scanner",
    category: "Scanner",
    cost: 520,
    resources: { "rare-gases": 2, "water-ice": 4 },
    effects: { scannerRange: 10 },
    description: "Improves discovery depth and reveals hidden stations or weak signals.",
  },
  {
    id: "mineral-spectrometer",
    name: "Mineral Spectrometer",
    category: "Scanner",
    cost: 380,
    resources: { "nickel-iron": 3 },
    effects: { scannerRange: 4 },
    description: "Unlocks accurate mining yield estimates and resource scans.",
  },
  {
    id: "thermal-shielding",
    name: "Thermal Shielding",
    category: "Hull",
    cost: 560,
    resources: { titanium: 2, "rare-crystals": 1 },
    effects: { heatResistance: 18 },
    description: "Improves survival around accretion disks, lava worlds, and flare stars.",
  },
  {
    id: "radiation-shield",
    name: "Radiation Shield",
    category: "Hull",
    cost: 620,
    resources: { uranium: 1, "rare-gases": 2 },
    effects: { radiationResistance: 20 },
    description: "Reduces electronic damage from radiation belts and pulsars.",
  },
  {
    id: "cargo-expansion",
    name: "Cargo Expansion",
    category: "Cargo",
    cost: 420,
    resources: { "industrial-metals": 6 },
    effects: { cargoCapacity: 40 },
    description: "Adds modular cargo bays for mining, delivery, and probe payloads.",
  },
  {
    id: "gravity-stabilizer",
    name: "Gravity Stabilizer",
    category: "Navigation",
    cost: 760,
    resources: { "gravitic-data": 2, titanium: 2 },
    effects: { gravityResistance: 18 },
    description: "Keeps autopilot authority in black-hole and slingshot zones.",
  },
  {
    id: "autopilot-suite",
    name: "Autopilot Suite",
    category: "Autopilot",
    cost: 480,
    resources: { "industrial-metals": 3, "charged-particles": 2 },
    effects: { autopilotReliability: 16 },
    description: "Unlocks docking assist, orbit hold, velocity matching, and collision avoidance.",
  },
  {
    id: "core-shielding",
    name: "Core Shielding",
    category: "Hull",
    cost: 980,
    resources: { "high-energy-particles": 2, titanium: 4 },
    effects: { radiationResistance: 28, heatResistance: 12 },
    description: "Required for galactic-core route permissions.",
  },
  {
    id: "quantum-cartography",
    name: "Quantum Cartography Suite",
    category: "Navigation",
    cost: 1200,
    resources: { "ancient-alloy": 1, "dark-matter-sample": 1 },
    effects: { scannerRange: 18, warpRange: 8 },
    description: "Charts hidden systems, encoded map fragments, and ancient gate exits.",
  },
];

export const AUTOPILOT_MODES = [
  "Manual",
  "Hold orbit",
  "Follow target",
  "Approach planet",
  "Match velocity",
  "Escape gravity well",
  "Dock with station",
  "Plot slingshot",
  "Avoid collision",
];

export const ROUTE_TYPES = [
  { id: "safe", label: "Safe route", fuelMultiplier: 1.18, timeMultiplier: 1.25, riskMultiplier: 0.55 },
  { id: "fast", label: "Fast route", fuelMultiplier: 1.35, timeMultiplier: 0.72, riskMultiplier: 1.2 },
  { id: "efficient", label: "Fuel-efficient route", fuelMultiplier: 0.78, timeMultiplier: 1.42, riskMultiplier: 0.9 },
  { id: "risky", label: "Risky shortcut", fuelMultiplier: 0.88, timeMultiplier: 0.82, riskMultiplier: 1.65 },
  { id: "unknown", label: "Unknown route", fuelMultiplier: 1.0, timeMultiplier: 1.1, riskMultiplier: 1.9 },
  { id: "black-hole", label: "Black-hole-assisted route", fuelMultiplier: 0.7, timeMultiplier: 0.62, riskMultiplier: 2.2 },
];

export const STATION_SERVICE_LABELS = {
  repair: "Repair Ship",
  refuel: "Refuel",
  missions: "Mission Board",
  scanner: "Upgrade Scanner",
  maps: "Buy Star Maps",
  logs: "Read Logs",
  trade: "Sell Resources",
  routes: "Unlock Routes",
  shipyard: "Ship Upgrades",
};

const STATION_SERVICES_BY_TYPE = {
  Shipyard: ["repair", "refuel", "shipyard", "scanner", "trade"],
  "Research Station": ["missions", "scanner", "logs", "maps", "routes"],
  "Survey Station": ["missions", "scanner", "maps", "logs"],
  "Survey Outpost": ["missions", "scanner", "trade"],
  "Deep-Space Relay": ["refuel", "maps", "routes", "missions"],
  "Trading Hub": ["refuel", "trade", "missions", "maps"],
  "Mining Outpost": ["refuel", "trade", "repair", "missions"],
  "Abandoned Station": ["logs", "missions", "scanner"],
  "Hazard Beacon": ["logs", "maps"],
  "Radiation Shield Hub": ["repair", "refuel", "shipyard", "routes"],
};

export const PROBE_TYPES = [
  { id: "scanner", label: "Scanner probe", cost: 45, effect: "Maps unknown objects from a safe distance." },
  { id: "gravity", label: "Gravity probe", cost: 65, effect: "Measures black holes, slingshot windows, and mass shadows." },
  { id: "heat", label: "Heat probe", cost: 45, effect: "Tests accretion disks, lava worlds, and flare envelopes." },
  { id: "radiation", label: "Radiation probe", cost: 55, effect: "Samples pulsar beams and radiation storms." },
  { id: "relay", label: "Relay probe", cost: 60, effect: "Improves navigation in nebula interference." },
  { id: "mapping", label: "Mapping probe", cost: 70, effect: "Catalogues routes, hidden stations, and unknown systems." },
];

export const FACTIONS = [
  "Earth Federation",
  "Outer Rim Miners",
  "Scientific Coalition",
  "Deep-Space Cartographers",
  "Independent Traders",
  "AI Probe Network",
  "Unknown Ancient Builders",
];

const FEATURE_PROFILES = {
  sol: {
    comets: [
      {
        id: "halley-vector",
        name: "Halley Vector",
        orbitRadius: 46,
        eccentricity: 0.78,
        tailColor: "#d9f5ff",
        resource: "water-ice",
      },
    ],
    miningSites: [
      { id: "ceres-vein", name: "Ceres Iron Vein", resource: "industrial-metals", richness: 6, position: [17.2, 0.4, -2.8] },
      { id: "vesta-nickel", name: "Vesta Nickel Ridge", resource: "nickel-iron", richness: 4, position: [-16.4, -0.2, 6.5] },
    ],
    signals: [{ id: "luna-relay", label: "Lost probe ping", target: "Earth Orbital Yard" }],
    weather: { type: "solar flare", severity: "low", effect: "Minor shield drain near the inner planets." },
  },
  "alpha-centauri": {
    miningSites: [
      { id: "centauri-nickel", name: "Centauri Debris Nickel", resource: "nickel-iron", richness: 5, position: [15.8, 0.6, -7.8] },
      { id: "aurelia-crystals", name: "Aurelia Crystal Trace", resource: "rare-crystals", richness: 2, position: [-8.2, 1.1, 3.4] },
    ],
    signals: [{ id: "relay-static", label: "Encoded relay fragment", target: "Centauri Relay" }],
    weather: { type: "magnetic storm", severity: "medium", effect: "Navigation drift rises near the binary plane." },
  },
  "wolf-359": {
    pulsars: [
      { id: "wolf-flare-pulse", name: "Wolf Flare Axis", position: [0, 0, 0], beamLength: 28, spinRate: 1.1, pulseInterval: 9 },
    ],
    weather: { type: "solar flare", severity: "medium", effect: "HUD flicker and temporary warp instability." },
  },
  sirius: {
    miningSites: [
      { id: "sirius-gas", name: "Ionized Gas Pocket", resource: "ionized-gases", richness: 5, position: [-11, 1.2, 12] },
    ],
    signals: [{ id: "sirius-distress", label: "Station distress signal", target: "Sirius Observatory" }],
    weather: { type: "radiation storm", severity: "medium", effect: "Shield drain near Sirius A." },
  },
  "orion-sector": {
    wormholes: [
      {
        id: "orion-rift",
        name: "Orion Temporary Wormhole",
        exitSystemId: "perseus-drift",
        stability: 62,
        collapseSeconds: 180,
        position: [-18, 3, 14],
      },
    ],
    anomalies: [
      { id: "orion-gravity-mirror", name: "Gravity Mirror", type: "Gravity mirror", position: [20, 4, -14], risk: "medium" },
      { id: "orion-prime-signal", name: "Prime Number Signal", type: "Signal repeating prime numbers", position: [-9, 3, -19], risk: "unknown" },
    ],
    miningSites: [
      { id: "orion-gas", name: "Nebula Gas Stream", resource: "nebula-gas", richness: 7, position: [18, 0.5, 9] },
      { id: "orion-exotics", name: "Trace Exotic Dust", resource: "trace-exotics", richness: 2, position: [-22, -1.1, -11] },
    ],
    signals: [{ id: "music-like-transmission", label: "Alien music-like transmission", target: "Prime Number Signal" }],
    weather: { type: "nebula lightning", severity: "high", effect: "Scanner range reduced until the storm settles." },
  },
  "pleiades-survey-zone": {
    comets: [
      { id: "pleiades-ice-needle", name: "Ice Needle Comet", orbitRadius: 28, eccentricity: 0.82, tailColor: "#d8e8ff", resource: "protostar-samples" },
    ],
    weather: { type: "dust surge", severity: "medium", effect: "Route safety estimates fluctuate." },
  },
  "sagittarius-rift": {
    pulsars: [
      { id: "sagittarius-pulsar", name: "Sgr-17 Neutron Star", position: [-6, 0, -3], beamLength: 38, spinRate: 1.65, pulseInterval: 7 },
    ],
    anomalies: [
      { id: "frozen-light", name: "Frozen Light Field", type: "Frozen light field", position: [16, 2, 11], risk: "high" },
    ],
    miningSites: [
      { id: "rift-organics", name: "Volatile Organic Drift", resource: "volatile-organics", richness: 6, position: [12, -0.7, -12] },
    ],
    weather: { type: "gravity wave", severity: "high", effect: "Warp arrival accuracy is degraded." },
  },
  "perseus-drift": {
    anomalies: [
      { id: "dead-ship-signal", name: "Dead Ship Signal", type: "Dead ship signal", position: [-11, 1.7, 12], risk: "medium" },
    ],
    miningSites: [
      { id: "perseus-ice", name: "Cryogenic Ice Shelf", resource: "cryogenic-ice", richness: 8, position: [9, 0.2, -9] },
      { id: "perseus-tech", name: "Abandoned Tech Cache", resource: "abandoned-tech", richness: 2, position: [-6, 1.1, 15] },
    ],
    signals: [{ id: "silent-web", label: "Unknown language burst", target: "Perseus Listening Post" }],
    weather: { type: "dust surge", severity: "medium", effect: "Low visibility around rogue mass shadows." },
  },
  "cygnus-x1-region": {
    pulsars: [
      { id: "cygnus-neutron-beacon", name: "Cygnus Neutron Beacon", position: [7, 0, -10], beamLength: 42, spinRate: 1.35, pulseInterval: 8 },
    ],
    anomalies: [
      { id: "xray-knot", name: "Dark Matter Knot", type: "Dark matter knot", position: [-14, 2.6, 7], risk: "extreme" },
    ],
    miningSites: [
      { id: "cygnus-dark-sample", name: "Dark Matter Trace", resource: "dark-matter-sample", richness: 1, position: [-13, 2.3, 8] },
    ],
    weather: { type: "radiation storm", severity: "extreme", effect: "Shields drain rapidly during beam alignment." },
  },
  "galactic-core-approach": {
    megastructures: [
      { id: "dead-observatory", name: "Dead Alien Observatory", type: "Dead alien observatory", position: [20, 4, 6], scale: 1.4 },
    ],
    miningSites: [
      { id: "core-particles", name: "High-Energy Particle Bloom", resource: "high-energy-particles", richness: 3, position: [15, 1, -8] },
    ],
    weather: { type: "magnetic storm", severity: "extreme", effect: "Power allocation decisions matter more near the core." },
  },
  "nyx-void": {
    wormholes: [
      {
        id: "nyx-gate",
        name: "Ancient Gate Rift",
        exitSystemId: "unknown-signal",
        stability: 42,
        collapseSeconds: 90,
        position: [11, 2.5, -17],
      },
    ],
    anomalies: [
      { id: "time-shear", name: "Time Distortion Field", type: "Time distortion field", position: [8, 3.2, -8], risk: "extreme" },
    ],
    miningSites: [
      { id: "nyx-exotic", name: "Exotic Particle Stream", resource: "exotic-particles", richness: 2, position: [-8, 0.7, 6] },
      { id: "nyx-gravity-data", name: "Horizon Telemetry Pocket", resource: "gravitic-data", richness: 4, position: [6, 2, 10] },
    ],
    weather: { type: "gravity wave", severity: "extreme", effect: "Black hole route bending can throw the ship off vector." },
  },
  "unknown-signal": {
    megastructures: [
      { id: "ancient-relay-gate", name: "Artificial Star Gate", type: "Artificial star gate", position: [0, 3, -12], scale: 1.8 },
      { id: "ringworld-fragment", name: "Ringworld Fragment", type: "Abandoned ringworld fragment", position: [-18, -1, 9], scale: 2.4 },
    ],
    anomalies: [
      { id: "impossible-planet", name: "Impossible Planet", type: "Impossible planet", position: [14, 0, 0], risk: "unknown" },
    ],
    miningSites: [
      { id: "ancient-alloy-cache", name: "Ancient Alloy Cache", resource: "ancient-alloy", richness: 1, position: [-15, 2.2, 10] },
    ],
    signals: [{ id: "encoded-map", label: "Encoded map fragment", target: "Artificial Star Gate" }],
    weather: { type: "gravity wave", severity: "unknown", effect: "Navigation computer cannot predict all exit vectors." },
  },
  "epsilon-eridani": {
    comets: [
      { id: "eridani-long-ice", name: "Eridani Long-Ice", orbitRadius: 38, eccentricity: 0.82, tailColor: "#d8f3ff", resource: "water-ice" },
    ],
    miningSites: [
      { id: "eridani-nickel-shoal", name: "Nickel Shoal", resource: "nickel-iron", richness: 5, position: [18, 0.6, -8] },
      { id: "eridani-gas-pocket", name: "Rare Gas Pocket", resource: "rare-gases", richness: 3, position: [-20, 1.2, 12] },
    ],
    signals: [{ id: "eridani-cold-lens", label: "Gravity wave pattern", target: "Cold Comet Belt" }],
    weather: { type: "dust surge", severity: "low", effect: "Outer belt particles brighten route markers." },
  },
  "tau-ceti": {
    miningSites: [
      { id: "ceti-iron-grid", name: "Ceti Iron Grid", resource: "industrial-metals", richness: 5, position: [17, 0.8, 5] },
      { id: "ceti-helium-pocket", name: "Helium-3 Pocket", resource: "helium-3", richness: 3, position: [-13, 1.2, -9] },
    ],
    signals: [{ id: "ceti-trade-pulse", label: "Encoded map fragment", target: "Tau Ceti Exchange" }],
    weather: { type: "solar flare", severity: "low", effect: "Civilian forecast network keeps routes stable." },
  },
  procyon: {
    anomalies: [
      { id: "procyon-clock", name: "White Dwarf Clock Drift", type: "Time distortion field", position: [7, 2, 5], risk: "medium" },
    ],
    miningSites: [
      { id: "procyon-crystal-shards", name: "Glass Crystal Shards", resource: "rare-crystals", richness: 3, position: [18, 0.5, -4] },
    ],
    signals: [{ id: "procyon-timing", label: "Repeating pulse", target: "Procyon B timing arc" }],
    weather: { type: "radiation storm", severity: "medium", effect: "White dwarf glare adds scanner noise." },
  },
  altair: {
    comets: [
      { id: "altair-knife-comet", name: "Knife-Tail Comet", orbitRadius: 30, eccentricity: 0.74, tailColor: "#e3efff", resource: "photonic-crystals" },
    ],
    miningSites: [
      { id: "altair-photonic-grit", name: "Photonic Grit", resource: "photonic-crystals", richness: 4, position: [16, 0.2, 9] },
    ],
    weather: { type: "magnetic storm", severity: "medium", effect: "Fast stellar rotation causes navigation drift." },
  },
  "betelgeuse-veil": {
    anomalies: [
      { id: "dust-shell-eclipse", name: "Dust Shell Eclipse", type: "Frozen light field", position: [-19, 4, 12], risk: "high" },
    ],
    miningSites: [
      { id: "veil-particles", name: "Hot Particle Bloom", resource: "high-energy-particles", richness: 3, position: [23, 2, -16] },
    ],
    weather: { type: "solar flare", severity: "high", effect: "Thermal shielding is strongly recommended." },
  },
  "rigel-frostline": {
    miningSites: [
      { id: "rigel-ice-cache", name: "Blue Ice Cache", resource: "cryogenic-ice", richness: 7, position: [28, 1, -10] },
      { id: "rigel-crystal-vein", name: "UV Crystal Vein", resource: "rare-crystals", richness: 3, position: [-24, -0.4, 15] },
    ],
    signals: [{ id: "rigel-lost-miner", label: "Emergency beacon", target: "Rigel Mining Outpost" }],
    weather: { type: "radiation storm", severity: "high", effect: "UV scatter drains shields near the frost belt." },
  },
  "deneb-gate": {
    wormholes: [
      { id: "deneb-ancient-aperture", name: "Deneb Ancient Aperture", exitSystemId: "unknown-signal", stability: 48, collapseSeconds: 140, position: [14, 4, -18] },
    ],
    megastructures: [
      { id: "deneb-marker-array", name: "Marker Array", type: "Ancient relay gate", position: [-12, 3, 14], scale: 1.5 },
    ],
    anomalies: [
      { id: "deneb-harmonics", name: "Beacon Harmonics", type: "Signal repeating prime numbers", position: [20, 2, 7], risk: "unknown" },
    ],
    miningSites: [
      { id: "deneb-alloy-splinter", name: "Alloy Splinter", resource: "ancient-alloy", richness: 1, position: [-16, 2, 11] },
    ],
    weather: { type: "gravity wave", severity: "unknown", effect: "Ancient markers bend route prediction." },
  },
  "antares-crucible": {
    anomalies: [
      { id: "antares-thermal-echo", name: "Thermal Echo Cascade", type: "Time distortion field", position: [-14, 3, 8], risk: "high" },
    ],
    miningSites: [
      { id: "antares-titanium-stream", name: "Titanium Stream", resource: "titanium", richness: 5, position: [22, 0.9, 4] },
      { id: "antares-uranium-glow", name: "Uranium Glow", resource: "uranium", richness: 2, position: [-18, 1.4, -10] },
    ],
    weather: { type: "solar flare", severity: "high", effect: "Heat rises quickly in the inner crucible." },
  },
  "luyten-tidepool": {
    anomalies: [
      { id: "tidepool-life-noise", name: "Tidepool Life-Sign Noise", type: "Unknown language", position: [8, 1.5, 7], risk: "low" },
    ],
    miningSites: [
      { id: "luyten-organics", name: "Organic Drift", resource: "volatile-organics", richness: 4, position: [-8, 0.7, 6] },
    ],
    weather: { type: "solar flare", severity: "low", effect: "Red dwarf flares are forecastable but frequent." },
  },
  "trappist-chain": {
    anomalies: [
      { id: "resonance-clock", name: "Resonance Clock", type: "Gravity mirror", position: [0, 2.2, -11], risk: "medium" },
    ],
    miningSites: [
      { id: "trappist-water-chain", name: "Water Ice Chain", resource: "water-ice", richness: 6, position: [12, 0.3, 3] },
      { id: "trappist-metal-grit", name: "Metal Grit", resource: "industrial-metals", richness: 4, position: [-11, 0.2, -6] },
    ],
    signals: [{ id: "trappist-resonance", label: "Gravity wave pattern", target: "Resonance Clock" }],
    weather: { type: "gravity wave", severity: "medium", effect: "Compact orbital resonance affects slingshot prediction." },
  },
};

const DYNAMIC_EVENTS = [
  { type: "Solar flare detected", severity: "medium", reward: "Radiation forecast improved." },
  { type: "Station distress signal", severity: "risky", reward: "Rescue mission generated." },
  { type: "Temporary wormhole opened", severity: "unknown", reward: "Rare route opportunity." },
  { type: "Black hole instability rising", severity: "extreme", reward: "High-value gravity data available." },
  { type: "Nebula storm spreading", severity: "high", reward: "Scanner challenge unlocked." },
  { type: "Unknown object entered system", severity: "unknown", reward: "Anomaly investigation created." },
  { type: "Asteroid field crossing route", severity: "medium", reward: "Mining window opened." },
  { type: "Research beacon lost contact", severity: "risky", reward: "Recovery contract available." },
  { type: "Supernova warning", severity: "extreme", reward: "Evacuation route data unlocked." },
];

export function getSystemFeatureProfile(systemId) {
  return FEATURE_PROFILES[systemId] || {};
}

export function getStationServices(station) {
  return STATION_SERVICES_BY_TYPE[station?.type] || ["refuel", "missions", "trade", "logs"];
}

export function getCargoUsed(shipSystems) {
  return Object.entries(shipSystems?.cargo || {}).reduce((total, [resourceId, amount]) => {
    const resource = RESOURCE_CATALOG[resourceId];
    return total + Math.max(0, amount || 0) * (resource?.mass ?? 1);
  }, 0);
}

export function hasUpgrade(shipSystems, upgradeName) {
  if (!upgradeName) return true;
  return (shipSystems?.upgrades || []).includes(upgradeName);
}

export function upgradeDiscoveryState(currentState, nextState) {
  const currentIndex = DISCOVERY_ORDER.indexOf(currentState || "unknown");
  const nextIndex = DISCOVERY_ORDER.indexOf(nextState || "unknown");
  return nextIndex > currentIndex ? nextState : currentState || "unknown";
}

export function seedDiscoveryStates(systems = []) {
  return Object.fromEntries(
    systems.map((system) => [
      system.id,
      system.discovered ? system.scanLevel || "detected" : system.scanLevel || "unknown",
    ])
  );
}

export function getDiscoveryRank(state) {
  return DISCOVERY_ORDER.indexOf(state || "unknown");
}

export function normalizeShipSystems(value) {
  const merged = {
    ...INITIAL_SHIP_SYSTEMS,
    ...(value || {}),
    power: {
      ...INITIAL_SHIP_SYSTEMS.power,
      ...(value?.power || {}),
    },
    cargo: {
      ...INITIAL_SHIP_SYSTEMS.cargo,
      ...(value?.cargo || {}),
    },
    reputation: {
      ...INITIAL_SHIP_SYSTEMS.reputation,
      ...(value?.reputation || {}),
    },
    upgrades: Array.isArray(value?.upgrades) ? value.upgrades : INITIAL_SHIP_SYSTEMS.upgrades,
  };

  return clampShipSystems(merged);
}

export function clampShipSystems(shipSystems) {
  return {
    ...shipSystems,
    fuel: clamp(shipSystems.fuel, 0, shipSystems.maxFuel || 120),
    hull: clamp(shipSystems.hull, 0, 100),
    heat: clamp(shipSystems.heat, 0, 100),
    radiation: clamp(shipSystems.radiation, 0, 100),
    oxygen: clamp(shipSystems.oxygen, 0, 100),
    shield: clamp(shipSystems.shield, 0, 100),
    scannerRange: Math.max(1, shipSystems.scannerRange || 1),
    warpRange: Math.max(1, shipSystems.warpRange || 1),
    warpCoreStability: clamp(shipSystems.warpCoreStability, 0, 100),
    credits: Math.max(0, Math.round(shipSystems.credits || 0)),
  };
}

export function allocatePower(shipSystems, targetSystem, delta) {
  const current = normalizePower(shipSystems?.power);
  const next = { ...current };
  const boundedDelta = delta > 0 ? 5 : -5;
  next[targetSystem] = clamp(next[targetSystem] + boundedDelta, 10, 70);

  let total = next.engines + next.scanners + next.shields;
  const others = ["engines", "scanners", "shields"].filter((key) => key !== targetSystem);

  while (total > 100) {
    const donor = others.sort((a, b) => next[b] - next[a])[0];
    if (!donor || next[donor] <= 10) break;
    next[donor] -= 1;
    total -= 1;
  }

  while (total < 100) {
    const receiver = others.sort((a, b) => next[a] - next[b])[0];
    if (!receiver || next[receiver] >= 70) break;
    next[receiver] += 1;
    total += 1;
  }

  return {
    ...shipSystems,
    power: next,
  };
}

export function normalizePower(power) {
  const engines = clamp(power?.engines ?? 34, 10, 70);
  const scanners = clamp(power?.scanners ?? 33, 10, 70);
  const shields = clamp(power?.shields ?? 33, 10, 70);
  const total = engines + scanners + shields || 1;

  return {
    engines: Math.round((engines / total) * 100),
    scanners: Math.round((scanners / total) * 100),
    shields: 100 - Math.round((engines / total) * 100) - Math.round((scanners / total) * 100),
  };
}

export function buildNavigationPlan(route, routeTypeId, activeSystem, destinationSystem) {
  if (!route) return null;

  const type = ROUTE_TYPES.find((item) => item.id === routeTypeId) || ROUTE_TYPES[0];
  const baseRisk = getRouteRisk(route);
  const profileRisk = getSystemRisk(destinationSystem) + getSystemRisk(activeSystem);
  const risk = clamp(Math.round((baseRisk + profileRisk) * type.riskMultiplier), 2, 95);
  const fuelCost = Math.max(1, Math.ceil((route.fuelCost || route.distanceLy * 2) * type.fuelMultiplier));
  const etaMinutes = Math.max(1, Math.round((route.distanceLy || 1) * 5 * type.timeMultiplier));

  return {
    route,
    type,
    fuelCost,
    etaMinutes,
    risk,
    safety: clamp(100 - risk, 0, 100),
    requiredWarpRange: route.requiredWarpRange || route.distanceLy || 1,
    hazardSummary: route.hazardRisk || destinationSystem?.dangerLevel || "unknown",
  };
}

export function assessWarpReadiness({ shipSystems, route, navigationPlan }) {
  if (!route || !navigationPlan) {
    return { ready: false, reason: "No route plotted.", risk: 0 };
  }

  const fuelCost = navigationPlan.fuelCost;
  const requiredRange = navigationPlan.requiredWarpRange;

  if (route.status === "locked" || route.status === "restricted") {
    return {
      ready: false,
      reason: route.unlockRequirement
        ? `Locked: ${route.unlockRequirement} required.`
        : "Route authority denied.",
      risk: navigationPlan.risk,
    };
  }

  if (route.unlockRequirement && !hasUpgrade(shipSystems, route.unlockRequirement)) {
    return {
      ready: false,
      reason: `${route.unlockRequirement} required.`,
      risk: navigationPlan.risk,
    };
  }

  if ((shipSystems?.fuel || 0) < fuelCost) {
    return {
      ready: false,
      reason: `Insufficient fuel. Need ${fuelCost}.`,
      risk: navigationPlan.risk,
    };
  }

  if ((shipSystems?.warpRange || 0) < requiredRange) {
    return {
      ready: false,
      reason: `Warp range ${shipSystems?.warpRange || 0} ly is below ${requiredRange} ly.`,
      risk: navigationPlan.risk,
    };
  }

  if ((shipSystems?.warpCoreStability || 0) < 35) {
    return {
      ready: false,
      reason: "Warp core stability is too low.",
      risk: navigationPlan.risk,
    };
  }

  return {
    ready: true,
    reason: "Ready for warp.",
    risk: navigationPlan.risk,
  };
}

export function resolveWarpOutcome({ shipSystems, route, navigationPlan, destinationSystem, systems = [] }) {
  const stabilityBonus = (shipSystems?.warpCoreStability || 0) * 0.35;
  const upgradeBonus = hasUpgrade(shipSystems, "Warp Stabilizer Mk-II") ? 14 : 0;
  const failureRisk = clamp(navigationPlan.risk - stabilityBonus - upgradeBonus, 2, 72);
  const roll = Math.random() * 100;
  const unstable = ["unstable", "anomaly"].includes(route?.status) || navigationPlan.type.id === "unknown";
  const blackHoleBent = navigationPlan.type.id === "black-hole" || destinationSystem?.blackHoles?.length > 0;
  const routeDistorted = unstable && roll < failureRisk + 16;
  const failed = roll < failureRisk * 0.34;
  const diversionPool = systems.filter(
    (system) => system.id !== destinationSystem?.id && system.regionId === destinationSystem?.regionId
  );
  const divertedSystem =
    routeDistorted && diversionPool.length > 0
      ? diversionPool[Math.floor(Math.random() * diversionPool.length)]
      : null;

  if (failed) {
    return {
      status: "failed",
      arrivedSystemId: null,
      fuelCost: Math.ceil(navigationPlan.fuelCost * 0.45),
      hullDamage: Math.ceil(failureRisk * 0.12),
      heatGain: Math.ceil(failureRisk * 0.2),
      radiationGain: blackHoleBent ? 8 : 3,
      message: "Warp field collapsed before translation. Emergency cutoff prevented total loss.",
    };
  }

  if (divertedSystem) {
    return {
      status: "diverted",
      arrivedSystemId: divertedSystem.id,
      fuelCost: navigationPlan.fuelCost,
      hullDamage: Math.ceil(failureRisk * 0.08),
      heatGain: Math.ceil(failureRisk * 0.18),
      radiationGain: blackHoleBent ? 10 : 4,
      message: `Route distortion dropped the ship near ${divertedSystem.displayName || divertedSystem.name}.`,
    };
  }

  return {
    status: "success",
    arrivedSystemId: destinationSystem?.id,
    fuelCost: navigationPlan.fuelCost,
    hullDamage: blackHoleBent ? 2 : 0,
    heatGain: unstable ? 8 : 4,
    radiationGain: blackHoleBent ? 6 : 2,
    message: `Arrived near the outer edge of ${destinationSystem?.displayName || destinationSystem?.name}.`,
  };
}

export function applyWarpOutcome(shipSystems, outcome) {
  return clampShipSystems({
    ...shipSystems,
    fuel: (shipSystems?.fuel || 0) - (outcome?.fuelCost || 0),
    hull: (shipSystems?.hull || 0) - (outcome?.hullDamage || 0),
    heat: (shipSystems?.heat || 0) + (outcome?.heatGain || 0),
    radiation: (shipSystems?.radiation || 0) + (outcome?.radiationGain || 0),
    warpCoreStability:
      (shipSystems?.warpCoreStability || 0) -
      (outcome?.status === "failed" ? 18 : outcome?.status === "diverted" ? 10 : 4),
  });
}

export function tickShipSystems(shipSystems, { speed = 0, activeSystem, blackHoleTelemetry, cosmicWeather } = {}) {
  const power = normalizePower(shipSystems?.power);
  const speedFactor = clamp(speed / 900, 0, 1.8);
  const hazardSeverity = getSystemRisk(activeSystem) / 100;
  const blackHoleStress = clamp((blackHoleTelemetry?.hullStrain || 0) / 100, 0, 1);
  const weatherSeverity = getSeverityScore(cosmicWeather?.severity) / 100;
  const shieldLoad = Math.max(hazardSeverity, blackHoleStress, weatherSeverity);
  const shieldFactor = power.shields / 40;
  const scannerHeat = power.scanners > 45 ? 0.25 : 0;
  const engineHeat = speedFactor * (power.engines / 50);
  const radiationResistance = hasUpgrade(shipSystems, "Radiation Shield") ? 0.62 : 1;
  const heatResistance = hasUpgrade(shipSystems, "Thermal Shielding") ? 0.68 : 1;

  const next = {
    ...shipSystems,
    fuel: (shipSystems?.fuel || 0) - speedFactor * 0.18 - Math.max(0, power.shields - 40) * 0.003,
    heat:
      (shipSystems?.heat || 0) +
      (engineHeat + scannerHeat + weatherSeverity * 1.2) * heatResistance -
      0.55,
    radiation:
      (shipSystems?.radiation || 0) +
      (hazardSeverity * 0.7 + blackHoleStress * 1.2 + weatherSeverity * 0.8) * radiationResistance -
      0.18,
    oxygen: (shipSystems?.oxygen || 0) - 0.025 - Math.max(0, (shipSystems?.hull || 100) < 35 ? 0.08 : 0),
    shield:
      (shipSystems?.shield || 0) -
      shieldLoad * (1.25 / Math.max(0.7, shieldFactor)) +
      Math.max(0, power.shields - 33) * 0.055,
    hull:
      (shipSystems?.hull || 0) -
      Math.max(0, (shipSystems?.heat || 0) - 82) * 0.018 -
      Math.max(0, (shipSystems?.radiation || 0) - 86) * 0.018 -
      Math.max(0, 12 - (shipSystems?.shield || 0)) * 0.012,
    warpCoreStability: (shipSystems?.warpCoreStability || 0) + 0.22 - weatherSeverity * 0.35,
  };

  return clampShipSystems(next);
}

export function runScannerSweep({ scannerTypeId, activeSystem, discoveryStates, shipSystems }) {
  const scanner = SCANNER_TYPES.find((item) => item.id === scannerTypeId) || SCANNER_TYPES[0];
  const hasRequiredUpgrade = hasUpgrade(shipSystems, scanner.upgrade);
  const currentState = discoveryStates?.[activeSystem?.id] || activeSystem?.scanLevel || "unknown";
  const targetState = hasRequiredUpgrade ? scanner.state : "detected";
  const nextState = upgradeDiscoveryState(currentState, targetState);
  const profile = getSystemFeatureProfile(activeSystem?.id);
  const revealed = [];

  if (scanner.id === "star") {
    revealed.push(`${activeSystem?.starClass || "Unclassified star"} confirmed`);
  }

  if (scanner.id === "planet") {
    revealed.push(`${activeSystem?.planets?.length || 0} planet signatures refined`);
  }

  if (scanner.id === "resource") {
    const resources = [...(activeSystem?.resources || []), ...(profile.miningSites || []).map((site) => site.resource)];
    revealed.push(`${new Set(resources).size} resource signatures detected`);
  }

  if (scanner.id === "anomaly") {
    revealed.push(`${(activeSystem?.anomalies || []).length + (profile.anomalies || []).length} anomaly signatures isolated`);
  }

  if (scanner.id === "gravity") {
    revealed.push(`${(activeSystem?.blackHoles || []).length} black hole fields and ${profile.wormholes?.length || 0} rift exits mapped`);
  }

  if (scanner.id === "life") {
    revealed.push(`${activeSystem?.stations?.length || 0} station or habitat targets checked`);
  }

  if (scanner.id === "radiation") {
    revealed.push(`${(activeSystem?.hazards || []).length + (profile.pulsars || []).length} radiation hazards forecast`);
  }

  return {
    scanner,
    currentState,
    nextState,
    blocked: !hasRequiredUpgrade,
    powerCost: scanner.powerCost,
    revealed,
    summary: hasRequiredUpgrade
      ? `${scanner.label} complete. ${revealed.join(". ")}.`
      : `${scanner.label} ran in limited mode. Upgrade required: ${scanner.upgrade}.`,
  };
}

export function buildCodexEntries({ systems = [], regions = [], discoveryStates = {}, staticEntries = [] }) {
  const entries = [...staticEntries];

  regions.forEach((region) => {
    const discovered = region.discovered || getDiscoveryRank(discoveryStates[region.id]) >= 1;
    entries.push({
      id: `region-${region.id}`,
      title: region.name,
      category: "Regions",
      discovered,
      summary: `${region.type} | danger ${region.dangerLevel}`,
      details: region.description,
      relatedIds: region.knownSystems || [],
    });
  });

  systems.forEach((system) => {
    const state = discoveryStates[system.id] || system.scanLevel || "unknown";
    const rank = getDiscoveryRank(state);
    const profile = getSystemFeatureProfile(system.id);

    entries.push({
      id: `system-${system.id}`,
      title: system.displayName || system.name,
      category: "Star Systems",
      discovered: rank >= 1 || system.discovered,
      summary: `${system.type} | ${system.distanceFromSol.toFixed?.(1) || 0} ly from Sol | ${state}`,
      details: system.description,
      relatedIds: [...(system.resources || []), ...(system.anomalies || [])],
    });

    if (rank >= 2 || system.discovered) {
      (system.planets || []).forEach((planet) => {
        entries.push({
          id: `planet-${system.id}-${slugify(planet.name)}`,
          title: planet.name,
          category: planet.moons?.length ? "Planets" : "Planets",
          discovered: true,
          summary: `${classifyPlanet(planet)} | ${planet.moons?.length || 0} moon(s)`,
          details: getPlanetScienceSummary(planet),
          relatedIds: [system.id],
        });
      });

      (system.stations || []).forEach((station) => {
        entries.push({
          id: `station-${station.id || slugify(station.name)}`,
          title: station.name,
          category: "Stations",
          discovered: true,
          summary: station.type || "Station",
          details: `${station.name} offers ${getStationServices(station).map((service) => STATION_SERVICE_LABELS[service]).join(", ")}.`,
          relatedIds: [system.id],
        });
      });
    }

    if (rank >= 3 || system.discovered) {
      (system.blackHoles || []).forEach((blackHole) => {
        entries.push({
          id: `black-hole-${blackHole.id || slugify(blackHole.name)}`,
          title: blackHole.name,
          category: "Black Holes",
          discovered: true,
          summary: `Event horizon radius ${blackHole.eventHorizonRadius}`,
          details: "Compact-object telemetry suggests severe tidal stress and route bending.",
          relatedIds: [system.id],
        });
      });

      [...(profile.anomalies || []), ...(system.anomalies || []).map((name) => ({ id: name, name, type: "Anomaly" }))].forEach((anomaly) => {
        entries.push({
          id: `anomaly-${system.id}-${slugify(anomaly.id || anomaly.name)}`,
          title: anomaly.name,
          category: "Anomalies",
          discovered: true,
          summary: anomaly.type || "Anomaly",
          details: "Anomalous object can trigger scans, malfunctions, hidden routes, or mission unlocks.",
          relatedIds: [system.id],
        });
      });

      (profile.megastructures || []).forEach((structure) => {
        entries.push({
          id: `mega-${structure.id}`,
          title: structure.name,
          category: "Megastructures",
          discovered: true,
          summary: structure.type,
          details: "Ancient structure with potential route, story, and technology unlocks.",
          relatedIds: [system.id],
        });
      });
    }
  });

  return dedupeEntries(entries);
}

export function buildMissionBoard(activeSystem, dynamicEvents = []) {
  const profile = getSystemFeatureProfile(activeSystem?.id);
  const missions = [
    {
      id: `science-${activeSystem?.id}`,
      title: `Survey ${activeSystem?.displayName || activeSystem?.name}`,
      category: "Science",
      difficulty: activeSystem?.dangerLevel === "extreme" ? "Extreme" : "Routine",
      reward: { credits: 180, reputation: "Scientific Coalition", amount: 2 },
      description: "Complete a scanner sweep and catalogue the system.",
    },
    {
      id: `mapping-${activeSystem?.id}`,
      title: "Map Local Route Hazards",
      category: "Mapping",
      difficulty: (activeSystem?.hazards || []).length ? "Risky" : "Routine",
      reward: { credits: 140, reputation: "Deep-Space Cartographers", amount: 2 },
      description: "Use the navigation computer to refine route safety estimates.",
    },
  ];

  if ((activeSystem?.stations || []).length > 0) {
    missions.push({
      id: `station-${activeSystem.id}`,
      title: `Recover station telemetry`,
      category: "Recovery",
      difficulty: "Risky",
      reward: { credits: 220, reputation: "Earth Federation", amount: 2 },
      description: "Dock or connect remotely with a local station and recover telemetry.",
    });
  }

  if ((profile.anomalies || []).length > 0 || (activeSystem?.anomalies || []).length > 0) {
    missions.push({
      id: `anomaly-${activeSystem.id}`,
      title: "Investigate Anomaly Signature",
      category: "Anomaly investigation",
      difficulty: activeSystem?.dangerLevel === "extreme" ? "Unknown" : "Risky",
      reward: { credits: 320, resource: "gravitic-data", amount: 1 },
      description: "Scan an impossible object and stabilize the result into the codex.",
    });
  }

  if ((profile.miningSites || []).length > 0) {
    missions.push({
      id: `mining-${activeSystem.id}`,
      title: "Extract Survey Sample",
      category: "Mining",
      difficulty: "Routine",
      reward: { credits: 160, reputation: "Outer Rim Miners", amount: 1 },
      description: "Scan and mine a resource node without overheating the extractor.",
    });
  }

  dynamicEvents.slice(0, 2).forEach((event) => {
    missions.push({
      id: `event-${event.id}`,
      title: event.type,
      category: event.type.includes("distress") ? "Rescue" : "Hazard survival",
      difficulty: event.severity === "extreme" ? "Extreme" : "Risky",
      reward: { credits: 260, reputation: "Independent Traders", amount: 1 },
      description: event.reward || "Respond to the active dynamic event.",
    });
  });

  return missions;
}

export function createDynamicEvent(activeSystem) {
  const profile = getSystemFeatureProfile(activeSystem?.id);
  const dangerBonus = getSeverityScore(activeSystem?.dangerLevel);
  const index = Math.floor(Math.random() * DYNAMIC_EVENTS.length);
  const event = DYNAMIC_EVENTS[index];
  const location =
    activeSystem?.stations?.[0]?.name ||
    profile.anomalies?.[0]?.name ||
    profile.wormholes?.[0]?.name ||
    activeSystem?.displayName ||
    activeSystem?.name ||
    "unknown space";

  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: event.type,
    severity: dangerBonus > 75 ? "extreme" : event.severity,
    location,
    reward: event.reward,
    createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
}

export function mineResource(shipSystems, activeSystem, selectedSiteId) {
  const profile = getSystemFeatureProfile(activeSystem?.id);
  const site = (profile.miningSites || []).find((item) => item.id === selectedSiteId) || profile.miningSites?.[0];

  if (!site) {
    return { nextShipSystems: shipSystems, message: "No mining target is currently available.", mined: null };
  }

  if (!hasUpgrade(shipSystems, "Mineral Spectrometer") && site.richness < 3) {
    return {
      nextShipSystems: shipSystems,
      message: "Extractor could not isolate the faint vein. Mineral Spectrometer recommended.",
      mined: null,
    };
  }

  const cargoUsed = getCargoUsed(shipSystems);
  const resource = RESOURCE_CATALOG[site.resource] || { mass: 1, label: site.resource };
  const yieldAmount = Math.max(1, Math.min(site.richness, Math.ceil(2 + Math.random() * site.richness)));
  const availableCapacity = Math.max(0, (shipSystems?.cargoCapacity || 0) - cargoUsed);
  const stored = Math.min(yieldAmount, Math.floor(availableCapacity / Math.max(resource.mass, 1)) || (resource.mass === 0 ? yieldAmount : 0));

  if (stored <= 0) {
    return { nextShipSystems: shipSystems, message: "Cargo bay is full.", mined: null };
  }

  const nextShipSystems = clampShipSystems({
    ...shipSystems,
    cargo: {
      ...(shipSystems?.cargo || {}),
      [site.resource]: (shipSystems?.cargo?.[site.resource] || 0) + stored,
    },
    heat: (shipSystems?.heat || 0) + 6 + stored,
    fuel: (shipSystems?.fuel || 0) - 1,
  });

  return {
    nextShipSystems,
    mined: { ...site, amount: stored },
    message: `Extracted ${stored} ${resource.label || site.resource} from ${site.name}.`,
  };
}

export function sellCargo(shipSystems) {
  const value = Object.entries(shipSystems?.cargo || {}).reduce((total, [resourceId, amount]) => {
    const resource = RESOURCE_CATALOG[resourceId];
    return total + (resource?.value || 5) * (amount || 0);
  }, 0);

  return clampShipSystems({
    ...shipSystems,
    cargo: {},
    credits: (shipSystems?.credits || 0) + value,
  });
}

export function canInstallUpgrade(shipSystems, upgrade) {
  if (!upgrade) return { ok: false, reason: "No upgrade selected." };
  if (hasUpgrade(shipSystems, upgrade.name)) return { ok: false, reason: "Already installed." };
  if ((shipSystems?.credits || 0) < upgrade.cost) return { ok: false, reason: `Need ${upgrade.cost} credits.` };

  const missing = Object.entries(upgrade.resources || {}).find(
    ([resourceId, amount]) => (shipSystems?.cargo?.[resourceId] || 0) < amount
  );

  if (missing) return { ok: false, reason: `Need ${missing[1]} ${RESOURCE_CATALOG[missing[0]]?.label || missing[0]}.` };
  return { ok: true, reason: "Ready." };
}

export function installUpgrade(shipSystems, upgrade) {
  const check = canInstallUpgrade(shipSystems, upgrade);
  if (!check.ok) return { nextShipSystems: shipSystems, message: check.reason };

  const nextCargo = { ...(shipSystems?.cargo || {}) };
  Object.entries(upgrade.resources || {}).forEach(([resourceId, amount]) => {
    nextCargo[resourceId] = Math.max(0, (nextCargo[resourceId] || 0) - amount);
    if (nextCargo[resourceId] === 0) delete nextCargo[resourceId];
  });

  const effects = upgrade.effects || {};
  const nextShipSystems = clampShipSystems({
    ...shipSystems,
    cargo: nextCargo,
    credits: (shipSystems?.credits || 0) - upgrade.cost,
    maxFuel: (shipSystems?.maxFuel || 120) + (effects.maxFuel || 0),
    fuel: (shipSystems?.fuel || 0) + (effects.maxFuel || 0),
    scannerRange: (shipSystems?.scannerRange || 0) + (effects.scannerRange || 0),
    warpRange: Math.max(shipSystems?.warpRange || 0, effects.warpRange || 0) + (effects.warpRange && effects.warpRange < 12 ? effects.warpRange : 0),
    cargoCapacity: (shipSystems?.cargoCapacity || 0) + (effects.cargoCapacity || 0),
    warpCoreStability: (shipSystems?.warpCoreStability || 0) + (effects.warpCoreStability || 0),
    upgrades: [...(shipSystems?.upgrades || []), upgrade.name],
  });

  return {
    nextShipSystems,
    message: `${upgrade.name} installed.`,
  };
}

export function launchProbe(shipSystems, probeTypeId, activeSystem) {
  const probeType = PROBE_TYPES.find((item) => item.id === probeTypeId) || PROBE_TYPES[0];

  if ((shipSystems?.credits || 0) < probeType.cost) {
    return { nextShipSystems: shipSystems, probe: null, message: `Need ${probeType.cost} credits.` };
  }

  const profile = getSystemFeatureProfile(activeSystem?.id);
  const target =
    profile.anomalies?.[0]?.name ||
    profile.wormholes?.[0]?.name ||
    activeSystem?.blackHoles?.[0]?.name ||
    activeSystem?.planets?.[0]?.name ||
    activeSystem?.displayName ||
    "deep space";

  return {
    nextShipSystems: clampShipSystems({
      ...shipSystems,
      credits: (shipSystems?.credits || 0) - probeType.cost,
      scannerRange: (shipSystems?.scannerRange || 0) + (probeType.id === "relay" ? 1 : 0),
    }),
    probe: {
      id: `${probeType.id}-${Date.now()}`,
      type: probeType.label,
      target,
      status: "transmitting",
      launchedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
    message: `${probeType.label} launched toward ${target}.`,
  };
}

export function completeMission(shipSystems, mission) {
  if (!mission?.reward) return shipSystems;

  const nextCargo = { ...(shipSystems?.cargo || {}) };
  if (mission.reward.resource) {
    nextCargo[mission.reward.resource] = (nextCargo[mission.reward.resource] || 0) + (mission.reward.amount || 1);
  }

  const nextReputation = { ...(shipSystems?.reputation || {}) };
  if (mission.reward.reputation) {
    nextReputation[mission.reward.reputation] =
      (nextReputation[mission.reward.reputation] || 0) + (mission.reward.amount || 1);
  }

  return clampShipSystems({
    ...shipSystems,
    cargo: nextCargo,
    reputation: nextReputation,
    credits: (shipSystems?.credits || 0) + (mission.reward.credits || 0),
  });
}

export function getPlanetDetails(planet, system) {
  if (!planet) return null;
  const type = classifyPlanet(planet);
  const gravity = Math.max(0.08, planet.radius * 1.15).toFixed(2);
  const temperature = getPlanetTemperature(planet, system);

  return {
    name: planet.name,
    type,
    atmosphere: getAtmosphere(type),
    temperature,
    gravity: `${gravity} g`,
    resources: inferPlanetResources(planet, system),
    cloudCover: type === "Gas giant" || type === "Ocean" || type === "Toxic" ? "High" : "Low",
    ringSystem: planet.hasRings ? "Present" : "None",
    moonCount: planet.moons?.length || 0,
    hazards: getPlanetHazards(type, temperature),
    scanNotes: getPlanetScienceSummary(planet),
  };
}

export function getPhotoFilters(filter) {
  switch (filter) {
    case "spectral":
      return "saturate(1.35) contrast(1.1) hue-rotate(18deg)";
    case "noir":
      return "grayscale(0.92) contrast(1.35)";
    case "archive":
      return "sepia(0.35) contrast(1.08) brightness(0.94)";
    default:
      return "none";
  }
}

export function createSavePayload(state) {
  return {
    version: 2,
    savedAt: new Date().toISOString(),
    ...state,
  };
}

export function loadSavedPayload() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.version === 2 ? parsed : null;
  } catch {
    return null;
  }
}

export function storeSavedPayload(payload) {
  window.localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
}

function getRouteRisk(route) {
  switch (route?.status) {
    case "stable":
      return 8;
    case "risky":
      return 24;
    case "unstable":
      return 42;
    case "anomaly":
      return 55;
    case "restricted":
      return 66;
    case "locked":
      return 80;
    default:
      return 35;
  }
}

function getSystemRisk(system) {
  return getSeverityScore(system?.dangerLevel);
}

function getSeverityScore(value) {
  switch (value) {
    case "low":
      return 12;
    case "medium":
      return 32;
    case "high":
      return 58;
    case "extreme":
      return 86;
    case "unknown":
      return 64;
    default:
      return 18;
  }
}

function classifyPlanet(planet) {
  const color = `${planet?.color || ""}`.toLowerCase();
  if (planet?.hasRings || planet?.radius > 1.05) return "Gas giant";
  if (color.includes("4f8cff") || color.includes("8ed8")) return "Ocean";
  if (color.includes("c65") || color.includes("8f51")) return "Desert";
  if (color.includes("273") || color.includes("4169")) return "Frozen rogue";
  if (color.includes("9c") || color.includes("8f")) return "Rocky";
  return planet?.radius > 0.8 ? "Rocky" : "Metallic";
}

function getAtmosphere(type) {
  switch (type) {
    case "Ocean":
      return "Nitrogen-oxygen trace mix";
    case "Gas giant":
      return "Hydrogen-helium envelope";
    case "Frozen rogue":
      return "Thin cryogenic haze";
    case "Desert":
      return "Dry carbon dioxide haze";
    case "Metallic":
      return "Trace vapor envelope";
    default:
      return "Thin silicate dust";
  }
}

function getPlanetTemperature(planet, system) {
  const starCount = system?.stars?.length || 0;
  const distance = Math.max(1, planet?.distance || 1);
  const stellarFactor = starCount > 1 ? 1.25 : starCount === 0 ? 0.25 : 1;
  const temp = Math.round((290 * stellarFactor) / Math.sqrt(distance / 10));
  return `${temp} K`;
}

function inferPlanetResources(planet, system) {
  const base = system?.resources || [];
  if (planet?.hasRings) return [...new Set([...base, "helium-3", "water-ice"])].slice(0, 4);
  if ((planet?.moons || []).length > 0) return [...new Set([...base, "industrial-metals"])].slice(0, 4);
  return base.slice(0, 3);
}

function getPlanetHazards(type, temperature) {
  const numericTemp = Number.parseInt(temperature, 10);
  const hazards = [];
  if (numericTemp > 430) hazards.push("heat");
  if (numericTemp < 120) hazards.push("cold");
  if (type === "Gas giant") hazards.push("crushing atmosphere");
  if (type === "Frozen rogue") hazards.push("low visibility");
  return hazards.length ? hazards : ["none confirmed"];
}

function getPlanetScienceSummary(planet) {
  return `${classifyPlanet(planet)} body with radius ${planet?.radius || "unknown"} sim units and ${(planet?.moons || []).length} confirmed moon(s).`;
}

function dedupeEntries(entries) {
  const seen = new Set();
  return entries.filter((entry) => {
    if (seen.has(entry.id)) return false;
    seen.add(entry.id);
    return true;
  });
}

function slugify(value) {
  return `${value || "unknown"}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function clamp(value, min, max) {
  const finite = Number.isFinite(value) ? value : min;
  return Math.max(min, Math.min(max, finite));
}
