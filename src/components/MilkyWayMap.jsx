import GalacticRegionNode from "./GalacticRegionNode";
import RegionDetailsPanel from "./RegionDetailsPanel";
import GalaxyRouteLayer from "./GalaxyRouteLayer";
import StarSystemLayer from "./StarSystemLayer";
import ScannerPanel from "./ScannerPanel";
import DiscoveryLog from "./DiscoveryLog";
import CodexPanel from "./CodexPanel";
import { GALAXY_MAP_MODES } from "../data/galaxy";
import { getRouteStatusLabel, getRoutesForNode } from "../data/galacticRoutes";

function getDangerLabel(dangerLevel) {
  switch (dangerLevel) {
    case "low":
      return "Low";
    case "medium":
      return "Medium";
    case "high":
      return "High";
    case "extreme":
      return "Extreme";
    default:
      return "Unknown";
  }
}

export default function MilkyWayMap({
  regions,
  selectedMapMode,
  currentRegionId,
  selectedRegionId,
  currentSystemId,
  selectedSystemId,
  destinationSystemId,
  discoveredRegionIds,
  discoveredSystemIds,
  systemsInSelectedRegion,
  galacticRoutes,
  starRoutesInRegion,
  selectedRegion,
  selectedSystem,
  destinationSystem,
  destinationRegion,
  scannerStatus,
  discoveryLog,
  codexEntries,
  travelPlan,
  navigationPlan,
  warpReadiness,
  warpState,
  onChangeMapMode,
  onSelectRegion,
  onSelectSystem,
  onSetRegionDestination,
  onSetSystemDestination,
  onLongRangeScan,
  onRegionScan,
  onDeepScan,
  onEngageWarp,
  onClose,
}) {
  const discoveredRegionSet = new Set(discoveredRegionIds || []);

  const regionNodesById = Object.fromEntries(
    regions.map((region) => [region.id, { x: region.position.x, y: region.position.y }])
  );

  const systemNodesById = Object.fromEntries(
    systemsInSelectedRegion.map((system) => [system.id, { x: system.x, y: system.y }])
  );

  const activeRegionRoutes = getRoutesForNode(galacticRoutes, selectedRegionId);

  return (
    <section className="galaxy-map-overlay">
      <div className="galaxy-map-shell milky-way-shell">
        <div className="galaxy-map-header">
          <div>
            <p className="eyebrow">Milky Way Navigation</p>
            <h2>Galactic Map</h2>
          </div>

          <div className="mw-header-actions">
            <div className="map-mode-switch">
              <button
                className={selectedMapMode === GALAXY_MAP_MODES.GALAXY ? "active" : ""}
                onClick={() => onChangeMapMode?.(GALAXY_MAP_MODES.GALAXY)}
              >
                Galaxy View
              </button>
              <button
                className={selectedMapMode === GALAXY_MAP_MODES.REGION ? "active" : ""}
                onClick={() => onChangeMapMode?.(GALAXY_MAP_MODES.REGION)}
              >
                Region View
              </button>
              <button
                className={selectedMapMode === GALAXY_MAP_MODES.SYSTEM ? "active" : ""}
                onClick={() => onChangeMapMode?.(GALAXY_MAP_MODES.SYSTEM)}
              >
                System View
              </button>
            </div>

            <button className="galaxy-close-button" onClick={onClose}>
              Close Map
            </button>
          </div>
        </div>

        <div className="galaxy-map-content">
          <div className="galaxy-map-panel mw-map-panel">
            {selectedMapMode === GALAXY_MAP_MODES.GALAXY ? (
              <>
                <GalaxyRouteLayer routes={galacticRoutes} nodesById={regionNodesById} />
                {regions.map((region) => (
                  <GalacticRegionNode
                    key={region.id}
                    region={region}
                    isSelected={selectedRegionId === region.id}
                    isCurrent={currentRegionId === region.id}
                    isDiscovered={region.discovered || discoveredRegionSet.has(region.id)}
                    onSelect={onSelectRegion}
                  />
                ))}
              </>
            ) : selectedMapMode === GALAXY_MAP_MODES.REGION ? (
              <>
                <GalaxyRouteLayer routes={starRoutesInRegion} nodesById={systemNodesById} />
                <StarSystemLayer
                  systems={systemsInSelectedRegion}
                  selectedSystemId={selectedSystemId}
                  destinationSystemId={destinationSystemId}
                  currentSystemId={currentSystemId}
                  discoveredSystemIds={discoveredSystemIds}
                  onSelectSystem={onSelectSystem}
                />
              </>
            ) : (
              <div className="mw-system-mode-placeholder">
                <h3>Classic System Route View</h3>
                <p>Switching to System View uses the original system map overlay for compatibility.</p>
              </div>
            )}
          </div>

          <aside className="galaxy-details-panel mw-side-panel">
            <RegionDetailsPanel
              region={selectedRegion}
              systems={systemsInSelectedRegion}
              selectedSystem={selectedSystem}
              discoveredSystemIds={discoveredSystemIds}
              onSelectSystem={onSelectSystem}
              onSetRegionDestination={onSetRegionDestination}
              onSetSystemDestination={onSetSystemDestination}
              travelPlan={travelPlan}
              navigationPlan={navigationPlan}
              warpReadiness={warpReadiness}
              warpState={warpState}
              onEngageWarp={onEngageWarp}
            />

            <ScannerPanel
              scannerStatus={scannerStatus}
              onLongRangeScan={onLongRangeScan}
              onRegionScan={onRegionScan}
              onDeepScan={onDeepScan}
            />

            <div className="system-card compact">
              <p className="eyebrow">Galactic Status</p>
              <h4>{selectedRegion?.name || "Unknown Region"}</h4>
              <p className="system-description">
                Current Region: {regions.find((region) => region.id === currentRegionId)?.name || "Unknown"}
                <br />
                Current System: {currentSystemId}
                <br />
                Destination Region: {destinationRegion?.name || "None"}
                <br />
                Destination System: {destinationSystem?.displayName || destinationSystem?.name || "None"}
                <br />
                Route Status: {travelPlan?.route ? getRouteStatusLabel(travelPlan.route.status) : "N/A"}
                <br />
                Distance From Sol: {selectedSystem?.distanceFromSol?.toFixed?.(1) || selectedRegion?.recommendedWarpRange || 0} ly
                <br />
                Scanner: {scannerStatus || "Idle"}
                <br />
                Warp Range: Placeholder
              </p>
            </div>

            <div className="system-card route-list">
              <p className="eyebrow">Region Routes</p>
              {activeRegionRoutes.map((route) => (
                <div key={route.id} className={`route-row route-row-${route.status}`}>
                  <span>{route.from} -&gt; {route.to}</span>
                  <strong>
                    {route.distanceLy} ly | {getRouteStatusLabel(route.status)}
                  </strong>
                </div>
              ))}
            </div>

            <DiscoveryLog entries={discoveryLog} />
            <CodexPanel entries={codexEntries} />
          </aside>
        </div>
      </div>
    </section>
  );
}
