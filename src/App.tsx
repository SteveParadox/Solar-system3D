/* eslint-disable @typescript-eslint/no-explicit-any, react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";

import SpaceScene from "./components/SpaceScene";
import HUD from "./components/HUD";
import GalaxyMap from "./components/GalaxyMap";
import MilkyWayMap from "./components/MilkyWayMap";
import MilkyWayBackdrop from "./components/MilkyWayBackdrop";
import CommandDeck from "./components/CommandDeck";
import WarpOverlay from "./components/WarpOverlay";

import { MISSIONS } from "./data/missions";
import { GALACTIC_CODEX_ENTRIES } from "./data/codex";
import { MILKY_WAY_GALAXY, GALAXY_MAP_MODES } from "./data/galaxy";
import {
  GALACTIC_REGIONS,
  getGalacticRegionById,
  getRegionTheme,
} from "./data/galacticRegions";
import { GALACTIC_HAZARDS } from "./data/galacticHazards";
import { GALACTIC_ROUTES, STAR_ROUTES } from "./data/galacticRoutes";
import {
  STAR_SYSTEMS,
  getStarSystemById,
  getStarSystemsByRegion,
} from "./data/starSystems";
import {
  INITIAL_SHIP_SYSTEMS,
  SAVE_KEY,
  allocatePower,
  applyWarpOutcome,
  assessWarpReadiness,
  buildCodexEntries,
  buildMissionBoard,
  buildNavigationPlan,
  clampShipSystems,
  completeMission,
  createDynamicEvent,
  createSavePayload,
  getPhotoFilters,
  getSystemFeatureProfile,
  hasUpgrade,
  installUpgrade,
  launchProbe,
  loadSavedPayload,
  mineResource,
  normalizeShipSystems,
  resolveWarpOutcome,
  runScannerSweep,
  seedDiscoveryStates,
  sellCargo,
  storeSavedPayload,
  tickShipSystems,
  upgradeDiscoveryState as upgradeGameDiscoveryState,
} from "./data/gameSystems";
import {
  applyScanResults,
  runDeepScan,
  runLongRangeScan,
  runRegionScan,
  summarizeDiscovery,
} from "./utils/discovery";
import { buildTravelPlan } from "./utils/galaxyRoutes";
import { generateProceduralGalaxySystems } from "./utils/proceduralGalaxy";
import { getMissionById, getMissionProgress } from "./utils/missions";

type MissionLogEntry = {
  id: string;
  time: string;
  message: string;
};

type ProximityData = {
  nearestPlanet?: string;
  centerDistance?: number;
  surfaceDistance?: number;
  approachSpeed?: number;
  collisionPlanet?: string | null;
  status?: "clear" | "warning" | "danger" | "collision";
};

type NavigationData = {
  targetPlanet?: string | null;
  targetDistance?: number | null;
  surfaceDistance?: number | null;
  alignment?: number | null;
  status?: "no-target" | "off-course" | "aligning" | "locked";
};

type MissionProgress = {
  missionId: string;
  targetPlanet: string;
  progress: number;
  status:
    | "idle"
    | "set-target"
    | "approach"
    | "adjust-speed"
    | "almost"
    | "collision"
    | "complete";
  requirementText: string;
  targetMatches: boolean;
  withinDistance: boolean;
  speedOk: boolean;
  isColliding: boolean;
};

type BlackHoleStatus =
  | "clear"
  | "gravity-well"
  | "warning"
  | "critical"
  | "event-horizon";

type BlackHoleTelemetry = {
  name: string | null;
  status: BlackHoleStatus;
  captured: boolean;
  centerDistance: number | null;
  eventHorizonDistance: number | null;
  pullStrength: number;
  tidalStress: "low" | "medium" | "critical";
  hullStrain: number;
  gravityShear: number;
  hullIntegrity: number;
  hullDamageRate?: number;
};

type GalacticDestination = {
  type: "region" | "system";
  id: string;
} | null;

function getBlackHoleDistortionLevel(telemetry: BlackHoleTelemetry | null): BlackHoleStatus {
  if (!telemetry) return "clear";

  switch (telemetry.status) {
    case "event-horizon":
      return "event-horizon";
    case "critical":
      return "critical";
    case "warning":
      return "warning";
    case "gravity-well":
      return "gravity-well";
    case "clear":
    default:
      return "clear";
  }
}

function findSystemInCollections(systemId: string | null, collections: Array<any[]>) {
  if (!systemId) return null;

  for (const collection of collections) {
    const found = collection.find((item) => item.id === systemId);
    if (found) return found;
  }

  return getStarSystemById(systemId);
}

const REGIONS = GALACTIC_REGIONS as any[];
const SYSTEMS = STAR_SYSTEMS as any[];
const REGION_ROUTES = GALACTIC_ROUTES as any[];
const SYSTEM_ROUTES = STAR_ROUTES as any[];
const GALAXY_HAZARDS = GALACTIC_HAZARDS as any[];
const CODEX_ENTRIES = GALACTIC_CODEX_ENTRIES as any[];

const proceduralGenerate: any = generateProceduralGalaxySystems;
const doLongRangeScan: any = runLongRangeScan;
const doRegionScan: any = runRegionScan;
const doDeepScan: any = runDeepScan;
const doApplyScanResults: any = applyScanResults;
const doSummarizeDiscovery: any = summarizeDiscovery;

export default function App() {
  const savedProgress = useMemo(() => loadSavedPayload(), []);

  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const [speed, setSpeed] = useState<number>(0);
  const [followShip, setFollowShip] = useState<boolean>(true);
  const [headingAssist, setHeadingAssist] = useState<boolean>(false);

  const [proximity, setProximity] = useState<ProximityData | null>(null);
  const [navigation, setNavigation] = useState<NavigationData | null>(null);
  const [blackHoleTelemetry, setBlackHoleTelemetry] =
    useState<BlackHoleTelemetry | null>(null);
  const [resetSignal, setResetSignal] = useState<number>(0);

  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(
    MISSIONS[0]?.id ?? null
  );
  const [completedMissionIds, setCompletedMissionIds] = useState<string[]>([]);
  const [missionLog, setMissionLog] = useState<MissionLogEntry[]>([]);

  const [galaxyMapOpen, setGalaxyMapOpen] = useState<boolean>(false);
  const [currentRegionId, setCurrentRegionId] = useState<string>(
    savedProgress?.currentRegionId || MILKY_WAY_GALAXY.defaultRegionId
  );
  const [selectedRegionId, setSelectedRegionId] = useState<string>(
    savedProgress?.selectedRegionId || savedProgress?.currentRegionId || MILKY_WAY_GALAXY.defaultRegionId
  );
  const [currentSystemId, setCurrentSystemId] = useState<string>(
    savedProgress?.currentSystemId || MILKY_WAY_GALAXY.defaultSystemId
  );
  const [selectedSystemId, setSelectedSystemId] = useState<string>(
    savedProgress?.selectedSystemId || MILKY_WAY_GALAXY.defaultSystemId
  );
  const [destinationSystemId, setDestinationSystemId] = useState<string | null>(
    savedProgress?.destinationSystemId || null
  );
  const [selectedMapMode, setSelectedMapMode] = useState<"galaxy" | "region" | "system">("galaxy");

  const [shipSystems, setShipSystems] = useState<any>(() =>
    normalizeShipSystems(savedProgress?.shipSystems || INITIAL_SHIP_SYSTEMS)
  );
  const [discoveryStates, setDiscoveryStates] = useState<Record<string, string>>(() => ({
    ...seedDiscoveryStates(SYSTEMS),
    ...(savedProgress?.discoveryStates || {}),
  }));
  const [selectedRouteType, setSelectedRouteType] = useState<string>(
    savedProgress?.selectedRouteType || "safe"
  );
  const [warpState, setWarpState] = useState<any>({
    phase: "idle",
    progress: 0,
    cooldownRemaining: 0,
    message: "",
    pending: null,
  });
  const [dynamicEvents, setDynamicEvents] = useState<any[]>(
    savedProgress?.dynamicEvents || []
  );
  const [captainLogs, setCaptainLogs] = useState<any[]>(
    savedProgress?.captainLogs || [
      {
        id: "log-start",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        message: "Captain's Log: Systems are online. Sol traffic control has cleared the ship for exploration.",
      },
    ]
  );
  const [probes, setProbes] = useState<any[]>(savedProgress?.probes || []);
  const [acceptedMissionIds, setAcceptedMissionIds] = useState<string[]>(
    savedProgress?.acceptedMissionIds || []
  );
  const [completedStrategicMissionIds, setCompletedStrategicMissionIds] = useState<string[]>(
    savedProgress?.completedStrategicMissionIds || []
  );
  const [dockedStationId, setDockedStationId] = useState<string | null>(
    savedProgress?.dockedStationId || null
  );
  const [autopilotMode, setAutopilotMode] = useState<string>("Manual");
  const [maneuverCommand, setManeuverCommand] = useState<any>(null);
  const [photoMode, setPhotoMode] = useState<boolean>(false);
  const [photoFilter, setPhotoFilter] = useState<string>("none");
  const [cameraFov, setCameraFov] = useState<number>(60);

  const [discoveredRegionIds, setDiscoveredRegionIds] = useState<string[]>(() =>
    savedProgress?.discoveredRegionIds ||
    REGIONS.filter((region) => region.discovered).map((region) => region.id)
  );
  const [discoveredSystemIds, setDiscoveredSystemIds] = useState<string[]>(() =>
    savedProgress?.discoveredSystemIds ||
    SYSTEMS.filter((system) => system.discovered || (savedProgress?.discoveryStates?.[system.id] && savedProgress.discoveryStates[system.id] !== "unknown")).map((system) => system.id)
  );
  const [scanResults, setScanResults] = useState<object[]>([]);
  const [scannerStatus, setScannerStatus] = useState<string>("Idle");
  const [discoveryLog, setDiscoveryLog] = useState<Array<{ id: string; title: string; summary: string }>>([]);
  const [galacticDestination, setGalacticDestination] = useState<GalacticDestination>(null);

  const generatedSystemsByRegion = useMemo<Record<string, any[]>>(
    () =>
      proceduralGenerate({
        regions: REGIONS,
        seed: MILKY_WAY_GALAXY.proceduralSeed,
        systemsPerRegion: 28,
      }) as Record<string, any[]>,
    []
  );

  const activeMission = useMemo(() => getMissionById(selectedMissionId), [selectedMissionId]);

  const activeSystem = useMemo<any>(() => {
    return getStarSystemById(currentSystemId) || getStarSystemById("sol");
  }, [currentSystemId]);

  const activeRegion = useMemo(() => {
    return getGalacticRegionById(currentRegionId) || getGalacticRegionById("local-bubble");
  }, [currentRegionId]);

  const selectedRegion = useMemo(() => {
    return getGalacticRegionById(selectedRegionId) || activeRegion;
  }, [selectedRegionId, activeRegion]);

  const curatedSystemsInSelectedRegion = useMemo(
    () => getStarSystemsByRegion(selectedRegion?.id),
    [selectedRegion?.id]
  );

  const generatedSystemsInSelectedRegion = useMemo(() => {
    const regionKey = selectedRegion?.id || "";
    return generatedSystemsByRegion[regionKey] || [];
  }, [generatedSystemsByRegion, selectedRegion?.id]);

  const systemsInSelectedRegion = useMemo(
    () => [...curatedSystemsInSelectedRegion, ...generatedSystemsInSelectedRegion],
    [curatedSystemsInSelectedRegion, generatedSystemsInSelectedRegion]
  );

  const selectedSystem = useMemo(
    () =>
      findSystemInCollections(selectedSystemId, [
        systemsInSelectedRegion,
        SYSTEMS,
      ]),
    [selectedSystemId, systemsInSelectedRegion]
  );

  const destinationSystem = useMemo(() => {
    if (!destinationSystemId) return null;
    return findSystemInCollections(destinationSystemId, [SYSTEMS, systemsInSelectedRegion]);
  }, [destinationSystemId, systemsInSelectedRegion]);

  const destinationRegion = useMemo(() => {
    if (!galacticDestination) return null;

    if (galacticDestination.type === "region") {
      return getGalacticRegionById(galacticDestination.id);
    }

    const destinationAsSystem = getStarSystemById(galacticDestination.id);
    return destinationAsSystem ? getGalacticRegionById(destinationAsSystem.regionId) : null;
  }, [galacticDestination]);

  const selectedRegionTheme = useMemo(
    () => getRegionTheme(selectedRegion?.id),
    [selectedRegion?.id]
  );

  const starRoutesInRegion = useMemo(() => {
    const knownIds = new Set(systemsInSelectedRegion.map((system) => system.id));
    return SYSTEM_ROUTES.filter((route: any) => knownIds.has(route.from) && knownIds.has(route.to));
  }, [systemsInSelectedRegion]);

  const travelPlan = useMemo(
    () =>
      buildTravelPlan({
        routes: SYSTEM_ROUTES,
        fromId: currentSystemId,
        toId: destinationSystemId,
      }),
    [currentSystemId, destinationSystemId]
  );

  const navigationPlan = useMemo(
    () =>
      buildNavigationPlan(
        travelPlan?.route,
        selectedRouteType,
        activeSystem,
        destinationSystem
      ),
    [activeSystem, destinationSystem, selectedRouteType, travelPlan?.route]
  );

  const warpReadiness = useMemo(
    () =>
      assessWarpReadiness({
        shipSystems,
        route: travelPlan?.route,
        navigationPlan,
      }),
    [navigationPlan, shipSystems, travelPlan?.route]
  );

  const codexEntries = useMemo(
    () =>
      (buildCodexEntries as any)({
        systems: SYSTEMS,
        regions: REGIONS,
        discoveryStates,
        staticEntries: CODEX_ENTRIES,
      }),
    [discoveryStates]
  );

  const missionBoard = useMemo(
    () => (buildMissionBoard as any)(activeSystem, dynamicEvents),
    [activeSystem, dynamicEvents]
  );

  const currentStation = useMemo(() => {
    const stations = Array.isArray(activeSystem?.stations) ? activeSystem.stations : [];
    if (dockedStationId) {
      return stations.find((station: any) => station.id === dockedStationId) || stations[0] || null;
    }
    return stations[0] || null;
  }, [activeSystem, dockedStationId]);

  const activeDiscoveryState =
    discoveryStates[currentSystemId] || activeSystem?.scanLevel || "unknown";

  const activeCosmicWeather = useMemo(() => {
    return getSystemFeatureProfile(activeSystem?.id)?.weather || null;
  }, [activeSystem]);

  const discoverySummary = useMemo(
    () =>
      doSummarizeDiscovery({
        discoveredRegionIds,
        discoveredSystemIds,
        totalRegions: REGIONS.length,
        totalSystems:
          SYSTEMS.length +
          Object.values(generatedSystemsByRegion).reduce(
            (count: number, systems: any) => count + systems.length,
            0
          ),
      }),
    [discoveredRegionIds, discoveredSystemIds, generatedSystemsByRegion]
  );

  const blackHoleDistortionLevel = useMemo(
    () => getBlackHoleDistortionLevel(blackHoleTelemetry),
    [blackHoleTelemetry]
  );

  const missionProgress = useMemo(() => {
    return getMissionProgress({
      mission: activeMission,
      speed,
      proximity,
      navigation,
    }) as MissionProgress | null;
  }, [activeMission, speed, proximity, navigation]);

  const appendCaptainLog = (message: string) => {
    setCaptainLogs((logs) =>
      [
        {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          message,
        },
        ...logs,
      ].slice(0, 24)
    );
  };

  useEffect(() => {
    if (!activeMission) return;
    if (missionProgress?.status !== "complete") return;
    if (completedMissionIds.includes(activeMission.id)) return;

    setCompletedMissionIds((ids) => [...ids, activeMission.id]);

    setMissionLog((log) =>
      [
        {
          id: `${activeMission.id}-${Date.now()}`,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          message: `Mission complete: ${activeMission.title}. ${activeMission.reward}`,
        },
        ...log,
      ].slice(0, 4)
    );
    appendCaptainLog(`Captain's Log: ${activeMission.title} complete. ${activeMission.reward}`);
  }, [activeMission, missionProgress?.status, completedMissionIds]);

  useEffect(() => {
    const tick = window.setInterval(() => {
      setShipSystems((systems: any) =>
        (tickShipSystems as any)(systems, {
          speed,
          activeSystem,
          blackHoleTelemetry,
          cosmicWeather: activeCosmicWeather,
        })
      );
    }, 1000);

    return () => window.clearInterval(tick);
  }, [activeCosmicWeather, activeSystem, blackHoleTelemetry, speed]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDynamicEvents((events) => {
        if (events.length >= 5) return events;
        return [createDynamicEvent(activeSystem), ...events].slice(0, 5);
      });
    }, 45000);

    return () => window.clearInterval(interval);
  }, [activeSystem]);

  useEffect(() => {
    if (warpState.phase !== "charging") return;

    const interval = window.setInterval(() => {
      setWarpState((state: any) => {
        if (state.phase !== "charging") return state;
        const nextProgress = Math.min(100, (state.progress || 0) + 5);
        if (nextProgress >= 100) {
          return {
            ...state,
            phase: "jumping",
            progress: 100,
            message: "Translation field engaged.",
          };
        }
        return {
          ...state,
          progress: nextProgress,
        };
      });
    }, 120);

    return () => window.clearInterval(interval);
  }, [warpState.phase]);

  useEffect(() => {
    if (warpState.phase !== "jumping" || !warpState.pending) return;

    const timeout = window.setTimeout(() => {
      const pending = warpState.pending;
      const outcome = (resolveWarpOutcome as any)({
        shipSystems,
        route: pending.route,
        navigationPlan: pending.navigationPlan,
        destinationSystem: pending.destinationSystem,
        systems: SYSTEMS,
      });

      setShipSystems((systems: any) => applyWarpOutcome(systems, outcome));

      if (outcome.arrivedSystemId) {
        const arrivedSystem = getStarSystemById(outcome.arrivedSystemId);
        if (arrivedSystem) {
          setCurrentSystemId(arrivedSystem.id);
          setCurrentRegionId(arrivedSystem.regionId);
          setSelectedSystemId(arrivedSystem.id);
          setSelectedRegionId(arrivedSystem.regionId);
          setDiscoveryStates((states) => ({
            ...states,
            [arrivedSystem.id]: upgradeGameDiscoveryState(states[arrivedSystem.id], "visited"),
          }));
          setDiscoveredSystemIds((ids) =>
            ids.includes(arrivedSystem.id) ? ids : [...ids, arrivedSystem.id]
          );
          setDiscoveredRegionIds((ids) =>
            ids.includes(arrivedSystem.regionId) ? ids : [...ids, arrivedSystem.regionId]
          );
          setResetSignal((value) => value + 1);
        }
      }

      appendCaptainLog(
        `Captain's Log: ${outcome.message} Fuel spent ${outcome.fuelCost}. Hull damage ${outcome.hullDamage}.`
      );

      setWarpState({
        phase: outcome.status === "failed" ? "failed" : "cooldown",
        progress: 100,
        cooldownRemaining: outcome.status === "failed" ? 6 : 8,
        message: outcome.message,
        pending: null,
      });
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [shipSystems, warpState]);

  useEffect(() => {
    if (warpState.phase !== "cooldown" && warpState.phase !== "failed") return;

    const interval = window.setInterval(() => {
      setWarpState((state: any) => {
        if (state.phase !== "cooldown" && state.phase !== "failed") return state;
        const nextRemaining = Math.max(0, (state.cooldownRemaining || 0) - 1);
        if (nextRemaining <= 0) {
          return {
            phase: "idle",
            progress: 0,
            cooldownRemaining: 0,
            message: "",
            pending: null,
          };
        }
        return {
          ...state,
          cooldownRemaining: nextRemaining,
        };
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [warpState.phase]);

  const resetSimulation = () => {
    setSelectedPlanet(null);
    setSpeed(0);
    setProximity(null);
    setNavigation(null);
    setBlackHoleTelemetry(null);
    setFollowShip(true);
    setHeadingAssist(false);
    setResetSignal((value) => value + 1);
  };

  const setMissionTarget = () => {
    if (!activeMission?.targetPlanet) return;
    setSelectedPlanet(activeMission.targetPlanet);
  };

  const handleSetSystemDestination = (systemId: string) => {
    setSelectedSystemId(systemId);
    setDestinationSystemId(systemId);
    setGalacticDestination({ type: "system", id: systemId });
    appendCaptainLog(`Navigation computer plotted ${systemId}.`);
  };

  const handleSetRegionDestination = (regionId: string) => {
    setSelectedRegionId(regionId);
    setGalacticDestination({ type: "region", id: regionId });
  };

  const appendDiscoveryLog = (title: string, summary: string) => {
    setDiscoveryLog((entries) => [
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        title,
        summary,
      },
      ...entries,
    ].slice(0, 12));
  };

  const applyScanResultState = (scanResult: object | null, statusText: string) => {
    if (!scanResult) return;

    setScanResults((results) => [scanResult, ...results].slice(0, 24));
    setScannerStatus(statusText);

    const updated = doApplyScanResults({
      currentDiscoveredSystemIds: discoveredSystemIds,
      currentDiscoveredRegionIds: discoveredRegionIds,
      scanResult,
    });

    setDiscoveredSystemIds((updated.discoveredSystemIds || []) as string[]);
    setDiscoveredRegionIds((updated.discoveredRegionIds || []) as string[]);
  };

  const handleLongRangeScan = () => {
    const result = doLongRangeScan({
      regionId: selectedRegion?.id,
      curatedSystems: SYSTEMS,
      generatedSystems: generatedSystemsInSelectedRegion,
    });

    applyScanResultState(result, "Long-range scan complete");
    appendDiscoveryLog("Long-Range Scan", `${result.revealed.length} systems detected`);
  };

  const handleRegionScan = () => {
    if (!selectedRegion) return;

    const result = doRegionScan({
      region: selectedRegion,
      hazards: GALAXY_HAZARDS,
      routes: REGION_ROUTES,
    });

    applyScanResultState(result, "Region scan complete");
    appendDiscoveryLog(
      "Region Scan",
      `${result.revealedHazards.length} hazards and ${result.revealedRoutes.length} routes refined`
    );
  };

  const handleDeepScan = () => {
    if (!selectedSystem) return;

    const result = doDeepScan({
      system: selectedSystem,
      requireGravityScanner: !hasUpgrade(shipSystems, "Gravity Scanner"),
    });

    if (!result) return;

    applyScanResultState(result, result.blocked ? "Deep scan blocked" : "Deep scan complete");
    appendDiscoveryLog(
      "Deep Scan",
      result.blocked ? result.reason || "Scan blocked" : result.summary || "Deep scan complete"
    );
  };

  const handleEngageWarp = () => {
    if (!destinationSystem || !travelPlan?.route || !navigationPlan) {
      appendCaptainLog("Captain's Log: Warp request denied. No valid route is plotted.");
      return;
    }

    if (!warpReadiness.ready || warpState.phase !== "idle") {
      appendCaptainLog(`Captain's Log: Warp request denied. ${warpReadiness.reason}`);
      return;
    }

    setWarpState({
      phase: "charging",
      progress: 0,
      cooldownRemaining: 0,
      message: `Charging ${navigationPlan.type.label.toLowerCase()} to ${destinationSystem.displayName || destinationSystem.name}.`,
      pending: {
        route: travelPlan.route,
        navigationPlan,
        destinationSystem,
      },
    });
  };

  const handleRunScanner = (scannerTypeId: string) => {
    const scan = runScannerSweep({
      scannerTypeId,
      activeSystem,
      discoveryStates,
      shipSystems,
    });

    setScanResults((results) => [scan, ...results].slice(0, 24));
    setScannerStatus(scan.summary);
    setShipSystems((systems: any) =>
      clampShipSystems({
        ...systems,
        heat: systems.heat + scan.powerCost * 0.55,
        fuel: systems.fuel - scan.powerCost * 0.08,
      })
    );
    setDiscoveryStates((states) => ({
      ...states,
      [activeSystem.id]: upgradeGameDiscoveryState(states[activeSystem.id], scan.nextState),
    }));
    setDiscoveredSystemIds((ids) =>
      ids.includes(activeSystem.id) ? ids : [...ids, activeSystem.id]
    );
    setDiscoveredRegionIds((ids) =>
      ids.includes(activeSystem.regionId) ? ids : [...ids, activeSystem.regionId]
    );
    appendDiscoveryLog(scan.scanner.label, scan.summary);
    appendCaptainLog(`Science Report: ${scan.summary}`);
  };

  const handleGenerateEvent = () => {
    const event = createDynamicEvent(activeSystem);
    setDynamicEvents((events) => [event, ...events].slice(0, 5));
    appendCaptainLog(`Ship Log: ${event.type} near ${event.location}.`);
  };

  const handleDock = (station: any) => {
    if (!station) return;

    if (dockedStationId === station.id) {
      setDockedStationId(null);
      appendCaptainLog(`Ship Log: Undocked from ${station.name}.`);
      return;
    }

    setDockedStationId(station.id);
    setShipSystems((systems: any) =>
      clampShipSystems({
        ...systems,
        oxygen: 100,
        heat: Math.max(0, systems.heat - 12),
      })
    );
    appendCaptainLog(`Ship Log: Docked at ${station.name}.`);
  };

  const handleStationService = (service: string, station: any) => {
    if (!station) return;

    if (service === "repair") {
      const cost = Math.ceil((100 - shipSystems.hull) * 4);
      setShipSystems((systems: any) =>
        clampShipSystems({
          ...systems,
          credits: Math.max(0, systems.credits - cost),
          hull: 100,
          shield: 100,
        })
      );
      appendCaptainLog(`Station Log: ${station.name} completed hull and shield repair.`);
      return;
    }

    if (service === "refuel") {
      const fuelNeeded = Math.max(0, shipSystems.maxFuel - shipSystems.fuel);
      const cost = Math.ceil(fuelNeeded * 2.5);
      setShipSystems((systems: any) =>
        clampShipSystems({
          ...systems,
          credits: Math.max(0, systems.credits - cost),
          fuel: systems.maxFuel,
          warpCoreStability: Math.min(100, systems.warpCoreStability + 8),
        })
      );
      appendCaptainLog(`Station Log: ${station.name} refueled the ship.`);
      return;
    }

    if (service === "trade") {
      setShipSystems((systems: any) => sellCargo(systems));
      appendCaptainLog(`Trade Log: Cargo sold at ${station.name}.`);
      return;
    }

    if (service === "maps" || service === "routes") {
      const regionSystems = getStarSystemsByRegion(activeSystem.regionId).map((system) => system.id);
      setDiscoveredSystemIds((ids) => Array.from(new Set([...ids, ...regionSystems])));
      setDiscoveryStates((states) => {
        const nextStates = { ...states };
        regionSystems.forEach((systemId) => {
          nextStates[systemId] = upgradeGameDiscoveryState(nextStates[systemId], "detected");
        });
        return nextStates;
      });
      appendCaptainLog(`Navigation Log: ${station.name} uploaded local star maps.`);
      return;
    }

    if (service === "scanner") {
      setShipSystems((systems: any) =>
        clampShipSystems({
          ...systems,
          scannerRange: systems.scannerRange + 2,
          credits: Math.max(0, systems.credits - 120),
        })
      );
      appendCaptainLog(`Station Log: ${station.name} tuned the scanner array.`);
      return;
    }

    appendCaptainLog(`Station Log: ${station.name} archive reviewed.`);
  };

  const handleAcceptMission = (mission: any) => {
    if (!mission || acceptedMissionIds.includes(mission.id)) return;
    setAcceptedMissionIds((ids) => [...ids, mission.id]);
    appendCaptainLog(`Mission Log: Accepted ${mission.title}.`);
  };

  const handleCompleteStrategicMission = (mission: any) => {
    if (!mission || completedStrategicMissionIds.includes(mission.id)) return;
    setCompletedStrategicMissionIds((ids) => [...ids, mission.id]);
    setShipSystems((systems: any) => completeMission(systems, mission));
    setDiscoveryStates((states) => ({
      ...states,
      [activeSystem.id]: upgradeGameDiscoveryState(states[activeSystem.id], "catalogued"),
    }));
    appendCaptainLog(`Captain's Log: ${mission.title} completed. Rewards transferred.`);
  };

  const handleInstallUpgrade = (upgrade: any) => {
    const result = installUpgrade(shipSystems, upgrade);
    setShipSystems(result.nextShipSystems);
    appendCaptainLog(`Engineering Log: ${result.message}`);
  };

  const handleMine = (siteId: string) => {
    const result = mineResource(shipSystems, activeSystem, siteId);
    setShipSystems(result.nextShipSystems);
    appendCaptainLog(`Mining Log: ${result.message}`);
  };

  const handleLaunchProbe = (probeTypeId: string) => {
    const result = launchProbe(shipSystems, probeTypeId, activeSystem);
    setShipSystems(result.nextShipSystems);
    if (result.probe) {
      setProbes((items) => [result.probe, ...items].slice(0, 8));
      setDiscoveryStates((states) => ({
        ...states,
        [activeSystem.id]: upgradeGameDiscoveryState(states[activeSystem.id], "mapped"),
      }));
    }
    appendCaptainLog(`Probe Log: ${result.message}`);
  };

  const handleUseWormhole = (wormhole: any) => {
    const exitSystem = getStarSystemById(wormhole?.exitSystemId);
    if (!exitSystem) {
      appendCaptainLog("Captain's Log: Wormhole exit could not be resolved.");
      return;
    }

    const stress = Math.max(3, Math.round((100 - (wormhole.stability || 50)) * 0.18));
    setShipSystems((systems: any) =>
      clampShipSystems({
        ...systems,
        hull: systems.hull - stress,
        heat: systems.heat + stress,
        radiation: systems.radiation + Math.ceil(stress * 0.5),
        warpCoreStability: systems.warpCoreStability - stress,
      })
    );
    setCurrentSystemId(exitSystem.id);
    setCurrentRegionId(exitSystem.regionId);
    setSelectedSystemId(exitSystem.id);
    setSelectedRegionId(exitSystem.regionId);
    setDiscoveryStates((states) => ({
      ...states,
      [exitSystem.id]: upgradeGameDiscoveryState(states[exitSystem.id], "detected"),
    }));
    setDiscoveredSystemIds((ids) => (ids.includes(exitSystem.id) ? ids : [...ids, exitSystem.id]));
    setResetSignal((value) => value + 1);
    appendCaptainLog(`Captain's Log: Wormhole transit exited near ${exitSystem.displayName || exitSystem.name}. Ship stress ${stress}.`);
  };

  const handleTriangulateSignal = (signal: any) => {
    if (!signal) return;
    setDiscoveryStates((states) => ({
      ...states,
      [activeSystem.id]: upgradeGameDiscoveryState(states[activeSystem.id], "scanned"),
    }));
    appendDiscoveryLog(signal.label, `Triangulated source: ${signal.target}.`);
    appendCaptainLog(`Signal Log: ${signal.label} triangulated to ${signal.target}.`);
  };

  const handleSetAutopilotMode = (mode: string) => {
    setAutopilotMode(mode);
    setHeadingAssist(mode !== "Manual");

    if (mode === "Escape gravity well") {
      setManeuverCommand({ id: Date.now(), type: "escape", strength: 6 });
    }

    if (mode === "Match velocity") {
      setManeuverCommand({ id: Date.now(), type: "match-velocity" });
    }

    appendCaptainLog(`Flight Computer: Autopilot set to ${mode}.`);
  };

  const handleSlingshot = () => {
    const hasGravityData = hasUpgrade(shipSystems, "Gravity Scanner") || activeSystem.blackHoles?.length > 0;
    const strength = hasGravityData ? 11 : 6;
    setManeuverCommand({ id: Date.now(), type: "slingshot", strength });
    setShipSystems((systems: any) =>
      clampShipSystems({
        ...systems,
        heat: systems.heat + (hasGravityData ? 4 : 9),
        shield: systems.shield - (hasGravityData ? 2 : 7),
      })
    );
    appendCaptainLog(
      hasGravityData
        ? "Navigation Log: Slingshot vector plotted and executed."
        : "Navigation Log: Slingshot attempted without gravity telemetry. Vector uncertainty increased."
    );
  };

  const handleAllocatePower = (system: string, delta: number) => {
    setShipSystems((systems: any) => allocatePower(systems, system, delta));
  };

  const handleSaveProgress = () => {
    storeSavedPayload(
      createSavePayload({
        currentRegionId,
        selectedRegionId,
        currentSystemId,
        selectedSystemId,
        destinationSystemId,
        discoveredRegionIds,
        discoveredSystemIds,
        discoveryStates,
        selectedRouteType,
        shipSystems,
        dynamicEvents,
        captainLogs,
        probes,
        acceptedMissionIds,
        completedStrategicMissionIds,
        dockedStationId,
      })
    );
    appendCaptainLog(`Ship Log: Progress saved to ${SAVE_KEY}.`);
  };

  const handleLoadProgress = () => {
    const payload = loadSavedPayload();
    if (!payload) {
      appendCaptainLog("Ship Log: No saved progress found.");
      return;
    }

    setCurrentRegionId(payload.currentRegionId || MILKY_WAY_GALAXY.defaultRegionId);
    setSelectedRegionId(payload.selectedRegionId || payload.currentRegionId || MILKY_WAY_GALAXY.defaultRegionId);
    setCurrentSystemId(payload.currentSystemId || MILKY_WAY_GALAXY.defaultSystemId);
    setSelectedSystemId(payload.selectedSystemId || payload.currentSystemId || MILKY_WAY_GALAXY.defaultSystemId);
    setDestinationSystemId(payload.destinationSystemId || null);
    setDiscoveredRegionIds(payload.discoveredRegionIds || []);
    setDiscoveredSystemIds(payload.discoveredSystemIds || []);
    setDiscoveryStates(payload.discoveryStates || seedDiscoveryStates(SYSTEMS));
    setSelectedRouteType(payload.selectedRouteType || "safe");
    setShipSystems(normalizeShipSystems(payload.shipSystems));
    setDynamicEvents(payload.dynamicEvents || []);
    setCaptainLogs(payload.captainLogs || []);
    setProbes(payload.probes || []);
    setAcceptedMissionIds(payload.acceptedMissionIds || []);
    setCompletedStrategicMissionIds(payload.completedStrategicMissionIds || []);
    setDockedStationId(payload.dockedStationId || null);
    setResetSignal((value) => value + 1);
    appendCaptainLog("Ship Log: Progress loaded.");
  };

  const handleCapturePhoto = () => {
    const canvas = document.querySelector("canvas");
    if (!(canvas instanceof HTMLCanvasElement)) {
      appendCaptainLog("Photo Log: Capture failed; canvas unavailable.");
      return;
    }

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `space-simulator-${Date.now()}.png`;
    link.click();
    appendCaptainLog("Photo Log: Screenshot captured.");
  };

  const galaxyStatus = {
    currentRegion: activeRegion?.name || "Unknown",
    currentSystem: activeSystem?.displayName || activeSystem?.name || "Unknown",
    selectedDestination:
      destinationSystem?.displayName ||
      destinationRegion?.name ||
      "None",
    routeStatus: travelPlan?.route?.status || "none",
    distanceFromSol:
      typeof selectedSystem?.distanceFromSol === "number"
        ? selectedSystem.distanceFromSol
        : activeSystem?.distanceFromSol || 0,
    discoveryCount: `${discoverySummary.discoveredSystems}/${discoverySummary.totalSystems}`,
    scannerStatus,
    scanCount: scanResults.length,
    warpRange: `${shipSystems.warpRange} ly`,
  };

  return (
    <main className={`app-shell black-hole-distortion-${blackHoleDistortionLevel} ${photoMode ? "photo-mode" : ""}`}>
      <div className="scene-canvas" style={{ filter: getPhotoFilters(photoFilter) }}>
        <Canvas
          camera={{ position: [0, 8, 28], fov: cameraFov }}
          dpr={[1, 2]}
          gl={{ preserveDrawingBuffer: true, antialias: true }}
        >
          <SpaceScene
            activeSystem={activeSystem}
            selectedPlanet={selectedPlanet}
            setSelectedPlanet={setSelectedPlanet}
            setSpeed={setSpeed}
            setProximity={setProximity}
            setNavigation={setNavigation}
            setBlackHoleTelemetry={setBlackHoleTelemetry}
            blackHoleTelemetry={blackHoleTelemetry}
            followShip={followShip}
            headingAssist={headingAssist}
            resetSignal={resetSignal}
            probes={probes}
            paused={photoMode}
            cameraFov={cameraFov}
            maneuverCommand={maneuverCommand}
            shipPower={shipSystems.power}
            fuelAvailable={shipSystems.fuel > 0}
          />
        </Canvas>
      </div>

      <MilkyWayBackdrop
        mode={galaxyMapOpen ? "map" : "flight"}
        visualTheme={selectedRegionTheme}
      />

      <div className="black-hole-vignette" aria-hidden="true" />
      <div className="black-hole-star-stretch" aria-hidden="true" />

      {!photoMode && (
      <button className="galaxy-map-toggle" onClick={() => setGalaxyMapOpen(true)}>
        Milky Way Map
      </button>
      )}

      {destinationSystem && (
        <div className="galaxy-destination-chip">
          <span>Destination</span>
          <strong>{destinationSystem.displayName || destinationSystem.name}</strong>
        </div>
      )}

      {!photoMode && (
        <>
          <HUD
            missions={MISSIONS}
            selectedMissionId={selectedMissionId}
            setSelectedMissionId={setSelectedMissionId}
            activeMission={activeMission}
            missionProgress={missionProgress}
            completedMissionIds={completedMissionIds}
            missionLog={missionLog}
            setMissionTarget={setMissionTarget}
            selectedPlanet={selectedPlanet}
            speed={speed}
            proximity={proximity}
            navigation={navigation}
            blackHoleTelemetry={blackHoleTelemetry}
            followShip={followShip}
            headingAssist={headingAssist}
            setFollowShip={setFollowShip}
            setHeadingAssist={setHeadingAssist}
            resetSimulation={resetSimulation}
            galaxyStatus={galaxyStatus}
          />

          <CommandDeck
            activeSystem={activeSystem}
            destinationSystem={destinationSystem}
            shipSystems={shipSystems}
            discoveryState={activeDiscoveryState}
            navigationPlan={navigationPlan}
            warpReadiness={warpReadiness}
            warpState={warpState}
            selectedRouteType={selectedRouteType}
            setSelectedRouteType={setSelectedRouteType}
            onEngageWarp={handleEngageWarp}
            onRunScanner={handleRunScanner}
            scanResults={scanResults}
            codexEntries={codexEntries}
            selectedPlanet={selectedPlanet}
            dynamicEvents={dynamicEvents}
            onGenerateEvent={handleGenerateEvent}
            station={currentStation}
            dockedStationId={dockedStationId}
            onDock={handleDock}
            onStationService={handleStationService}
            missionBoard={missionBoard}
            acceptedMissionIds={acceptedMissionIds}
            completedStrategicMissionIds={completedStrategicMissionIds}
            onAcceptMission={handleAcceptMission}
            onCompleteMission={handleCompleteStrategicMission}
            onInstallUpgrade={handleInstallUpgrade}
            onMine={handleMine}
            probes={probes}
            onLaunchProbe={handleLaunchProbe}
            onUseWormhole={handleUseWormhole}
            onTriangulateSignal={handleTriangulateSignal}
            onSetAutopilotMode={handleSetAutopilotMode}
            autopilotMode={autopilotMode}
            onSlingshot={handleSlingshot}
            captainLogs={captainLogs}
            onSave={handleSaveProgress}
            onLoad={handleLoadProgress}
            photoMode={photoMode}
            onTogglePhotoMode={() => setPhotoMode((value) => !value)}
            photoFilter={photoFilter}
            setPhotoFilter={setPhotoFilter}
            cameraFov={cameraFov}
            setCameraFov={setCameraFov}
            onCapturePhoto={handleCapturePhoto}
            onAllocatePower={handleAllocatePower}
          />
        </>
      )}

      {photoMode && (
        <div className="photo-toolbar">
          <button className="deck-button" onClick={() => setPhotoMode(false)}>Show HUD</button>
          <button className="deck-button" onClick={handleCapturePhoto}>Capture</button>
          <select value={photoFilter} onChange={(event) => setPhotoFilter(event.target.value)}>
            <option value="none">Natural</option>
            <option value="spectral">Spectral</option>
            <option value="noir">Noir</option>
            <option value="archive">Archive</option>
          </select>
        </div>
      )}

      <WarpOverlay warpState={warpState} />

      {galaxyMapOpen && selectedMapMode === GALAXY_MAP_MODES.SYSTEM && (
        <>
          <GalaxyMap
            systems={SYSTEMS}
            currentSystemId={currentSystemId}
            selectedSystemId={selectedSystemId}
            destinationSystemId={destinationSystemId}
            discoveredSystemIds={discoveredSystemIds}
            onSelectSystem={setSelectedSystemId}
            onSetDestination={handleSetSystemDestination}
            onClose={() => setGalaxyMapOpen(false)}
          />
          <div className="legacy-map-controls">
            <button
              className="galaxy-primary-button"
              onClick={() => setSelectedMapMode("galaxy")}
            >
              Back To Galaxy View
            </button>
          </div>
        </>
      )}

      {galaxyMapOpen && selectedMapMode !== GALAXY_MAP_MODES.SYSTEM && (
          <MilkyWayMap
          regions={REGIONS}
          selectedMapMode={selectedMapMode}
          currentRegionId={currentRegionId}
          selectedRegionId={selectedRegionId}
          currentSystemId={currentSystemId}
          selectedSystemId={selectedSystemId}
          destinationSystemId={destinationSystemId}
          discoveredRegionIds={discoveredRegionIds}
          discoveredSystemIds={discoveredSystemIds}
          systemsInSelectedRegion={systemsInSelectedRegion}
          galacticRoutes={REGION_ROUTES}
          starRoutesInRegion={starRoutesInRegion}
          selectedRegion={selectedRegion}
          selectedSystem={selectedSystem}
          destinationSystem={destinationSystem}
          destinationRegion={destinationRegion}
          scannerStatus={scannerStatus}
          discoveryLog={discoveryLog}
          codexEntries={codexEntries}
          travelPlan={travelPlan}
          navigationPlan={navigationPlan}
          warpReadiness={warpReadiness}
          warpState={warpState}
          onChangeMapMode={setSelectedMapMode}
          onSelectRegion={setSelectedRegionId}
          onSelectSystem={setSelectedSystemId}
          onSetRegionDestination={handleSetRegionDestination}
          onSetSystemDestination={handleSetSystemDestination}
          onLongRangeScan={handleLongRangeScan}
          onRegionScan={handleRegionScan}
          onDeepScan={handleDeepScan}
          onEngageWarp={handleEngageWarp}
          onClose={() => setGalaxyMapOpen(false)}
        />
      )}
    </main>
  );
}
