import { useMemo, useState } from "react";
import {
  AUTOPILOT_MODES,
  DISCOVERY_STATE_LABELS,
  PROBE_TYPES,
  RESOURCE_CATALOG,
  ROUTE_TYPES,
  SCANNER_TYPES,
  STATION_SERVICE_LABELS,
  UPGRADE_CATALOG,
  canInstallUpgrade,
  getCargoUsed,
  getPlanetDetails,
  getStationServices,
  getSystemFeatureProfile,
} from "../data/gameSystems";

const TABS = ["Overview", "Ship", "Warp", "Scanner", "Station", "Codex", "Logs"];

function formatNumber(value, digits = 0) {
  if (!Number.isFinite(value)) return "--";
  return value.toFixed(digits);
}

function getMeterClass(value) {
  if (value <= 25) return "danger";
  if (value <= 55) return "warning";
  return "safe";
}

function SystemMeter({ label, value, suffix = "%" }) {
  const safeValue = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  return (
    <div className="deck-meter">
      <div className="deck-meter-head">
        <span>{label}</span>
        <strong>{formatNumber(safeValue)}{suffix}</strong>
      </div>
      <div className={`deck-meter-track ${getMeterClass(safeValue)}`}>
        <div style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}

export default function CommandDeck({
  activeSystem,
  destinationSystem,
  shipSystems,
  discoveryState,
  navigationPlan,
  warpReadiness,
  warpState,
  selectedRouteType,
  setSelectedRouteType,
  onEngageWarp,
  onRunScanner,
  scanResults,
  codexEntries,
  selectedPlanet,
  dynamicEvents,
  onGenerateEvent,
  station,
  dockedStationId,
  onDock,
  onStationService,
  missionBoard,
  acceptedMissionIds,
  completedStrategicMissionIds,
  onAcceptMission,
  onCompleteMission,
  onInstallUpgrade,
  onMine,
  probes,
  onLaunchProbe,
  onUseWormhole,
  onTriangulateSignal,
  onSetAutopilotMode,
  autopilotMode,
  onSlingshot,
  captainLogs,
  onSave,
  onLoad,
  photoMode,
  onTogglePhotoMode,
  photoFilter,
  setPhotoFilter,
  cameraFov,
  setCameraFov,
  onCapturePhoto,
  onAllocatePower,
}) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [selectedScannerId, setSelectedScannerId] = useState("star");
  const [selectedProbeType, setSelectedProbeType] = useState("scanner");
  const [selectedUpgradeId, setSelectedUpgradeId] = useState(UPGRADE_CATALOG[0]?.id);
  const [selectedMissionId, setSelectedMissionId] = useState("");
  const [selectedMiningSiteId, setSelectedMiningSiteId] = useState("");

  const profile = useMemo(
    () => getSystemFeatureProfile(activeSystem?.id),
    [activeSystem?.id]
  );

  const stationServices = useMemo(() => getStationServices(station), [station]);
  const cargoUsed = getCargoUsed(shipSystems);
  const selectedPlanetDetails = useMemo(() => {
    const planet = (activeSystem?.planets || []).find((item) => item.name === selectedPlanet);
    return getPlanetDetails(planet, activeSystem);
  }, [activeSystem, selectedPlanet]);

  const selectedUpgrade =
    UPGRADE_CATALOG.find((upgrade) => upgrade.id === selectedUpgradeId) ||
    UPGRADE_CATALOG[0];
  const upgradeCheck = canInstallUpgrade(shipSystems, selectedUpgrade);
  const selectedMission =
    missionBoard.find((mission) => mission.id === selectedMissionId) || missionBoard[0];
  const selectedWormhole = profile.wormholes?.[0];
  const selectedSignal = profile.signals?.[0];
  const selectedMiningSite =
    (profile.miningSites || []).find((site) => site.id === selectedMiningSiteId) ||
    profile.miningSites?.[0];

  return (
    <aside className={`command-deck ${photoMode ? "photo-mode-deck" : ""}`}>
      <div className="deck-topline">
        <div>
          <p className="eyebrow">Command Deck</p>
          <h2>{activeSystem?.displayName || activeSystem?.name || "Unknown System"}</h2>
        </div>
        <button className="icon-button" onClick={onTogglePhotoMode} title="Photo mode">
          {photoMode ? "HUD" : "CAM"}
        </button>
      </div>

      <div className="deck-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="deck-body">
        {activeTab === "Overview" && (
          <div className="deck-stack">
            <div className="deck-card">
              <p className="eyebrow">Navigation Computer</p>
              <h3>{destinationSystem?.displayName || destinationSystem?.name || "No destination"}</h3>
              <div className="deck-data-grid">
                <p><span>Route</span>{navigationPlan?.type?.label || "Unplotted"}</p>
                <p><span>Fuel</span>{navigationPlan ? navigationPlan.fuelCost : "--"}</p>
                <p><span>Safety</span>{navigationPlan ? `${navigationPlan.safety}%` : "--"}</p>
                <p><span>ETA</span>{navigationPlan ? `${navigationPlan.etaMinutes} min` : "--"}</p>
              </div>
              <div className={`deck-status ${warpReadiness?.ready ? "ready" : "blocked"}`}>
                {warpReadiness?.reason || "Select a route"}
              </div>
            </div>

            <div className="deck-card">
              <p className="eyebrow">Ship Layer</p>
              <div className="deck-mini-grid">
                <SystemMeter label="Fuel" value={(shipSystems.fuel / shipSystems.maxFuel) * 100} />
                <SystemMeter label="Hull" value={shipSystems.hull} />
                <SystemMeter label="Shield" value={shipSystems.shield} />
                <SystemMeter label="Core" value={shipSystems.warpCoreStability} />
              </div>
            </div>

            <div className="deck-card">
              <p className="eyebrow">Live Galaxy</p>
              <div className="event-list">
                {dynamicEvents.length === 0 && <p className="deck-muted">No active event.</p>}
                {dynamicEvents.slice(0, 3).map((event) => (
                  <div key={event.id} className={`event-row severity-${event.severity}`}>
                    <span>{event.createdAt}</span>
                    <strong>{event.type}</strong>
                    <small>{event.location}</small>
                  </div>
                ))}
              </div>
              <button className="deck-button" onClick={onGenerateEvent}>Scan For Event</button>
            </div>
          </div>
        )}

        {activeTab === "Ship" && (
          <div className="deck-stack">
            <div className="deck-card">
              <p className="eyebrow">Systems</p>
              <SystemMeter label="Fuel" value={(shipSystems.fuel / shipSystems.maxFuel) * 100} />
              <SystemMeter label="Hull" value={shipSystems.hull} />
              <SystemMeter label="Heat" value={100 - shipSystems.heat} />
              <SystemMeter label="Radiation" value={100 - shipSystems.radiation} />
              <SystemMeter label="Oxygen" value={shipSystems.oxygen} />
              <SystemMeter label="Shield" value={shipSystems.shield} />
            </div>

            <div className="deck-card">
              <p className="eyebrow">Power Allocation</p>
              {["engines", "scanners", "shields"].map((system) => (
                <div className="power-row" key={system}>
                  <span>{system}</span>
                  <strong>{shipSystems.power[system]}%</strong>
                  <button onClick={() => onAllocatePower(system, -5)}>-</button>
                  <button onClick={() => onAllocatePower(system, 5)}>+</button>
                </div>
              ))}
            </div>

            <div className="deck-card">
              <p className="eyebrow">Cargo</p>
              <div className="deck-data-grid">
                <p><span>Capacity</span>{cargoUsed}/{shipSystems.cargoCapacity}</p>
                <p><span>Credits</span>{shipSystems.credits}</p>
              </div>
              <div className="cargo-list">
                {Object.keys(shipSystems.cargo || {}).length === 0 && <p className="deck-muted">Empty cargo bay.</p>}
                {Object.entries(shipSystems.cargo || {}).map(([resourceId, amount]) => (
                  <span key={resourceId}>{RESOURCE_CATALOG[resourceId]?.label || resourceId}: {amount}</span>
                ))}
              </div>
            </div>

            <div className="deck-card">
              <p className="eyebrow">Upgrade Tree</p>
              <select value={selectedUpgrade?.id || ""} onChange={(event) => setSelectedUpgradeId(event.target.value)}>
                {UPGRADE_CATALOG.map((upgrade) => (
                  <option key={upgrade.id} value={upgrade.id}>{upgrade.name}</option>
                ))}
              </select>
              <p className="deck-muted">{selectedUpgrade?.category} | {selectedUpgrade?.cost} credits</p>
              <button className="deck-button" disabled={!upgradeCheck.ok} onClick={() => onInstallUpgrade(selectedUpgrade)}>
                Install Upgrade
              </button>
              <div className={`deck-status ${upgradeCheck.ok ? "ready" : "blocked"}`}>{upgradeCheck.reason}</div>
            </div>
          </div>
        )}

        {activeTab === "Warp" && (
          <div className="deck-stack">
            <div className="deck-card">
              <p className="eyebrow">Route Planning</p>
              <div className="route-type-grid">
                {ROUTE_TYPES.map((routeType) => (
                  <button
                    key={routeType.id}
                    className={selectedRouteType === routeType.id ? "active" : ""}
                    onClick={() => setSelectedRouteType(routeType.id)}
                  >
                    {routeType.label}
                  </button>
                ))}
              </div>
              <div className="deck-data-grid">
                <p><span>Range</span>{shipSystems.warpRange} ly</p>
                <p><span>Fuel</span>{formatNumber(shipSystems.fuel)}/{shipSystems.maxFuel}</p>
                <p><span>Risk</span>{navigationPlan ? `${navigationPlan.risk}%` : "--"}</p>
                <p><span>Cooldown</span>{warpState.phase === "cooldown" ? `${Math.ceil(warpState.cooldownRemaining || 0)}s` : "Ready"}</p>
              </div>
              <button className="deck-button primary" disabled={!warpReadiness?.ready || warpState.phase !== "idle"} onClick={onEngageWarp}>
                Engage Warp
              </button>
              <div className={`deck-status ${warpReadiness?.ready ? "ready" : "blocked"}`}>{warpReadiness?.reason}</div>
            </div>

            <div className="deck-card">
              <p className="eyebrow">Maneuvers</p>
              <select value={autopilotMode} onChange={(event) => onSetAutopilotMode(event.target.value)}>
                {AUTOPILOT_MODES.map((mode) => <option key={mode} value={mode}>{mode}</option>)}
              </select>
              <button className="deck-button" onClick={onSlingshot}>Plot Slingshot</button>
              {selectedWormhole && (
                <button className="deck-button" onClick={() => onUseWormhole(selectedWormhole)}>
                  Enter {selectedWormhole.name}
                </button>
              )}
            </div>
          </div>
        )}

        {activeTab === "Scanner" && (
          <div className="deck-stack">
            <div className="deck-card">
              <p className="eyebrow">Discovery State</p>
              <h3>{DISCOVERY_STATE_LABELS[discoveryState] || "Unknown"}</h3>
              <select value={selectedScannerId} onChange={(event) => setSelectedScannerId(event.target.value)}>
                {SCANNER_TYPES.map((scanner) => <option key={scanner.id} value={scanner.id}>{scanner.label}</option>)}
              </select>
              <button className="deck-button primary" onClick={() => onRunScanner(selectedScannerId)}>
                Run Scanner
              </button>
              {scanResults[0] && <p className="deck-muted">{scanResults[0].summary}</p>}
            </div>

            <div className="deck-card">
              <p className="eyebrow">Probes</p>
              <select value={selectedProbeType} onChange={(event) => setSelectedProbeType(event.target.value)}>
                {PROBE_TYPES.map((probe) => <option key={probe.id} value={probe.id}>{probe.label}</option>)}
              </select>
              <button className="deck-button" onClick={() => onLaunchProbe(selectedProbeType)}>Launch Probe</button>
              <div className="event-list">
                {probes.slice(0, 3).map((probe) => (
                  <div key={probe.id} className="event-row severity-low">
                    <span>{probe.launchedAt}</span>
                    <strong>{probe.type}</strong>
                    <small>{probe.target}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="deck-card">
              <p className="eyebrow">Mining</p>
              {profile.miningSites?.length > 0 ? (
                <>
                  <select value={selectedMiningSite?.id || ""} onChange={(event) => setSelectedMiningSiteId(event.target.value)}>
                    {profile.miningSites.map((site) => <option key={site.id} value={site.id}>{site.name}</option>)}
                  </select>
                  <button className="deck-button" onClick={() => onMine(selectedMiningSite?.id)}>Extract Resource</button>
                </>
              ) : (
                <p className="deck-muted">No resource target in range.</p>
              )}
            </div>

            <div className="deck-card">
              <p className="eyebrow">Signals</p>
              {selectedSignal ? (
                <button className="deck-button" onClick={() => onTriangulateSignal(selectedSignal)}>
                  Triangulate {selectedSignal.label}
                </button>
              ) : (
                <p className="deck-muted">No mysterious signal detected.</p>
              )}
            </div>

            {selectedPlanetDetails && (
              <div className="deck-card">
                <p className="eyebrow">Planet Detail</p>
                <h3>{selectedPlanetDetails.name}</h3>
                <div className="deck-data-grid">
                  <p><span>Type</span>{selectedPlanetDetails.type}</p>
                  <p><span>Gravity</span>{selectedPlanetDetails.gravity}</p>
                  <p><span>Temp</span>{selectedPlanetDetails.temperature}</p>
                  <p><span>Moons</span>{selectedPlanetDetails.moonCount}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "Station" && (
          <div className="deck-stack">
            <div className="deck-card">
              <p className="eyebrow">Docking</p>
              <h3>{station?.name || "No station in system"}</h3>
              {station && (
                <>
                  <button className="deck-button primary" onClick={() => onDock(station)}>
                    {dockedStationId === station.id ? "Undock" : "Dock"}
                  </button>
                  <div className="station-services">
                    {stationServices.map((service) => (
                      <button key={service} onClick={() => onStationService(service, station)}>
                        {STATION_SERVICE_LABELS[service] || service}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="deck-card">
              <p className="eyebrow">Mission Board</p>
              <select value={selectedMission?.id || ""} onChange={(event) => setSelectedMissionId(event.target.value)}>
                {missionBoard.map((mission) => <option key={mission.id} value={mission.id}>{mission.title}</option>)}
              </select>
              {selectedMission && (
                <>
                  <div className="deck-data-grid">
                    <p><span>Category</span>{selectedMission.category}</p>
                    <p><span>Difficulty</span>{selectedMission.difficulty}</p>
                  </div>
                  <button className="deck-button" onClick={() => onAcceptMission(selectedMission)} disabled={acceptedMissionIds.includes(selectedMission.id)}>
                    Accept Mission
                  </button>
                  <button className="deck-button" onClick={() => onCompleteMission(selectedMission)} disabled={completedStrategicMissionIds.includes(selectedMission.id)}>
                    Complete Objective
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {activeTab === "Codex" && (
          <div className="deck-stack">
            <div className="deck-card">
              <p className="eyebrow">Galactic Codex</p>
              <h3>{codexEntries.filter((entry) => entry.discovered).length} entries</h3>
              <div className="codex-feed">
                {codexEntries.filter((entry) => entry.discovered).slice(0, 14).map((entry) => (
                  <div key={entry.id} className="codex-entry-row">
                    <span>{entry.category}</span>
                    <strong>{entry.title}</strong>
                    <small>{entry.summary}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "Logs" && (
          <div className="deck-stack">
            <div className="deck-card">
              <p className="eyebrow">Cinematic Logs</p>
              <div className="captain-log-list">
                {captainLogs.slice(0, 6).map((log) => (
                  <p key={log.id}><span>{log.time}</span>{log.message}</p>
                ))}
              </div>
            </div>

            <div className="deck-card">
              <p className="eyebrow">Save Progress</p>
              <div className="deck-button-row">
                <button className="deck-button" onClick={onSave}>Save</button>
                <button className="deck-button" onClick={onLoad}>Load</button>
              </div>
            </div>

            <div className="deck-card">
              <p className="eyebrow">Photo Mode</p>
              <div className="deck-button-row">
                <button className="deck-button" onClick={onTogglePhotoMode}>{photoMode ? "Exit" : "Enter"}</button>
                <button className="deck-button" onClick={onCapturePhoto}>Capture</button>
              </div>
              <select value={photoFilter} onChange={(event) => setPhotoFilter(event.target.value)}>
                <option value="none">Natural</option>
                <option value="spectral">Spectral</option>
                <option value="noir">Noir</option>
                <option value="archive">Archive</option>
              </select>
              <label className="deck-range">
                <span>FOV {cameraFov}</span>
                <input
                  type="range"
                  min="38"
                  max="82"
                  value={cameraFov}
                  onChange={(event) => setCameraFov(Number(event.target.value))}
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
