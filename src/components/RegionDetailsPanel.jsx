import { getRouteStatusLabel } from "../data/galacticRoutes";

function getDangerLabel(level) {
  switch (level) {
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

export default function RegionDetailsPanel({
  region,
  systems,
  selectedSystem,
  discoveredSystemIds,
  onSelectSystem,
  onSetRegionDestination,
  onSetSystemDestination,
  travelPlan,
  navigationPlan,
  warpReadiness,
  warpState,
  onEngageWarp,
}) {
  if (!region) {
    return (
      <aside className="mw-details-panel">
        <div className="system-card">
          <p className="eyebrow">Region Details</p>
          <h3>No Region Selected</h3>
        </div>
      </aside>
    );
  }

  const discoveredSet = new Set(discoveredSystemIds || []);

  return (
    <aside className="mw-details-panel">
      <div className="system-card">
        <p className="eyebrow">Selected Region</p>
        <h3>{region.name}</h3>
        <p className="system-description">{region.description}</p>

        <div className="system-meta-grid">
          <p>
            <span>Type</span>
            {region.type}
          </p>
          <p>
            <span>Danger</span>
            {getDangerLabel(region.dangerLevel)}
          </p>
          <p>
            <span>Warp Range</span>
            {region.recommendedWarpRange} ly
          </p>
          <p>
            <span>Status</span>
            {region.lockedReason ? "Locked" : "Open"}
          </p>
        </div>

        {region.lockedReason && (
          <p className="locked-reason">{region.lockedReason}</p>
        )}

        <button
          className="galaxy-primary-button"
          onClick={() => onSetRegionDestination?.(region.id)}
        >
          Set Region Destination
        </button>
      </div>

      <div className="system-card route-list">
        <p className="eyebrow">Known Systems</p>
        {systems.length === 0 && <p className="system-description">No known systems in this region.</p>}
        {systems.map((system) => {
          const discovered = system.discovered || discoveredSet.has(system.id);
          const label = discovered ? system.displayName || system.name : "Unclassified Signal";

          return (
            <button
              key={system.id}
              className={[
                "mw-system-row",
                selectedSystem?.id === system.id ? "selected" : "",
                discovered ? "discovered" : "undiscovered",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => onSelectSystem?.(system.id)}
            >
              <span>{label}</span>
              <strong>{getDangerLabel(system.dangerLevel)}</strong>
            </button>
          );
        })}
      </div>

      <div className="system-card compact">
        <p className="eyebrow">System Destination</p>
        <h4>{selectedSystem ? selectedSystem.displayName || selectedSystem.name : "No system selected"}</h4>

        <button
          className="galaxy-primary-button"
          disabled={!selectedSystem}
          onClick={() => selectedSystem && onSetSystemDestination?.(selectedSystem.id)}
        >
          Set System Destination
        </button>
      </div>

      <div className="system-card compact">
        <p className="eyebrow">Travel Planner</p>
        <h4>{travelPlan?.route ? `${travelPlan.route.distanceLy.toFixed(1)} ly` : "No route selected"}</h4>
        <p className="system-description">
          {travelPlan?.route
            ? `${getRouteStatusLabel(travelPlan.route.status)} | Fuel ${navigationPlan?.fuelCost || travelPlan.route.fuelCost} | Warp ${travelPlan.route.requiredWarpRange} | Safety ${navigationPlan?.safety ?? "--"}%`
            : "Select a destination to preview route availability."}
        </p>
        {!warpReadiness?.ready && warpReadiness?.reason && (
          <p className="locked-reason">{warpReadiness.reason}</p>
        )}
        <button
          className="galaxy-primary-button"
          disabled={!warpReadiness?.ready || warpState?.phase !== "idle"}
          onClick={onEngageWarp}
        >
          Engage Warp
        </button>
      </div>
    </aside>
  );
}
