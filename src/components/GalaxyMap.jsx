import { STAR_ROUTES, getStarSystemById } from "../data/starSystems";
import { getRouteClassName } from "../utils/galaxyRoutes";

function getDangerLabel(dangerLevel) {
  switch (dangerLevel) {
    case "low":
      return "Low Risk";
    case "medium":
      return "Moderate Risk";
    case "high":
      return "High Risk";
    case "extreme":
      return "Extreme Risk";
    default:
      return "Unknown Risk";
  }
}

function getRouteLabel(status) {
  switch (status) {
    case "stable":
      return "Stable Route";
    case "risky":
      return "Risky Route";
    case "unstable":
      return "Unstable Route";
    case "locked":
      return "Locked Route";
    case "restricted":
      return "Restricted Route";
    case "anomaly":
      return "Anomaly Route";
    default:
      return "Unknown Route";
  }
}

function resolveSystemById(systems, systemId) {
  if (!systemId) return null;

  const localMatch = systems.find((system) => system.id === systemId);
  if (localMatch) return localMatch;

  return getStarSystemById(systemId);
}

function getSystemDisplayName(system, discovered) {
  if (!system) return "Unknown";
  if (!discovered) return "Unknown Signal";
  return system.displayName || system.name;
}

export default function GalaxyMap({
  systems,
  currentSystemId,
  selectedSystemId,
  destinationSystemId,
  discoveredSystemIds,
  onSelectSystem,
  onSetDestination,
  onClose,
}) {
  const safeSystems = Array.isArray(systems) ? systems : [];
  const safeDiscoveredIds = Array.isArray(discoveredSystemIds)
    ? discoveredSystemIds
    : [];

  const isSystemDiscovered = (system) => {
    if (!system) return false;
    return Boolean(system.discovered || safeDiscoveredIds.includes(system.id));
  };

  const fallbackSystem =
    resolveSystemById(safeSystems, currentSystemId) || safeSystems[0] || null;

  const selectedSystem =
    resolveSystemById(safeSystems, selectedSystemId) || fallbackSystem;

  const destinationSystem = resolveSystemById(safeSystems, destinationSystemId);
  const currentSystem = resolveSystemById(safeSystems, currentSystemId) || fallbackSystem;

  if (!fallbackSystem) return null;

  return (
    <section className="galaxy-map-overlay">
      <div className="galaxy-map-shell">
        <div className="galaxy-map-header">
          <div>
            <p className="eyebrow">Galaxy Navigation</p>
            <h2>Star System Map</h2>
          </div>

          <button className="galaxy-close-button" onClick={onClose}>
            Close Map
          </button>
        </div>

        <div className="galaxy-map-content">
          <div className="galaxy-map-panel">
            <svg className="galaxy-routes" viewBox="0 0 100 100" aria-hidden="true">
              {STAR_ROUTES.map((route) => {
                const from = resolveSystemById(safeSystems, route.from);
                const to = resolveSystemById(safeSystems, route.to);

                if (!from || !to) return null;

                return (
                  <line
                    key={route.id}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    className={`galaxy-route ${getRouteClassName(route.status)}`}
                  />
                );
              })}
            </svg>

            {safeSystems.map((system) => {
              const discovered = isSystemDiscovered(system);
              const isSelected = selectedSystem?.id === system.id;
              const isCurrent = currentSystem?.id === system.id;
              const isDestination = destinationSystem?.id === system.id;

              return (
                <button
                  key={system.id}
                  className={[
                    "galaxy-star",
                    `danger-${system.dangerLevel || "unknown"}`,
                    discovered ? "discovered" : "undiscovered",
                    isSelected ? "selected" : "",
                    isCurrent ? "current" : "",
                    isDestination ? "destination" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={{
                    left: `${system.x || 0}%`,
                    top: `${system.y || 0}%`,
                  }}
                  onClick={() => onSelectSystem?.(system.id)}
                >
                  <span className="star-core" />
                  <span className="star-label">{getSystemDisplayName(system, discovered)}</span>
                </button>
              );
            })}
          </div>

          <aside className="galaxy-details-panel">
            <div className="system-card">
              <p className="eyebrow">Selected System</p>

              <h3>{getSystemDisplayName(selectedSystem, isSystemDiscovered(selectedSystem))}</h3>

              <div className="system-meta-grid">
                <p>
                  <span>Type</span>
                  {isSystemDiscovered(selectedSystem)
                    ? selectedSystem?.type || "Unknown"
                    : "Unclassified"}
                </p>

                <p>
                  <span>Sector</span>
                  {isSystemDiscovered(selectedSystem)
                    ? selectedSystem?.sector || "Unknown"
                    : "Unknown"}
                </p>

                <p>
                  <span>Distance</span>
                  {typeof selectedSystem?.distanceFromSol === "number"
                    ? `${selectedSystem.distanceFromSol.toFixed(2)} ly`
                    : "Unknown"}
                </p>

                <p>
                  <span>Danger</span>
                  {getDangerLabel(selectedSystem?.dangerLevel)}
                </p>
              </div>

              <p className="system-description">
                {isSystemDiscovered(selectedSystem)
                  ? selectedSystem?.description || "No description available."
                  : "This system has not been fully discovered. Long-range scanners detect a signal, but detailed classification is unavailable."}
              </p>

              <button
                className="galaxy-primary-button"
                disabled={!selectedSystem || selectedSystem.id === currentSystem?.id}
                onClick={() => selectedSystem && onSetDestination?.(selectedSystem.id)}
              >
                {selectedSystem?.id === currentSystem?.id
                  ? "Current System"
                  : isSystemDiscovered(selectedSystem)
                    ? "Set Destination"
                    : "Set Probe Target"}
              </button>
            </div>

            <div className="system-card compact">
              <p className="eyebrow">Current Location</p>
              <h4>{currentSystem?.displayName || currentSystem?.name || "Unknown"}</h4>
            </div>

            <div className="system-card compact">
              <p className="eyebrow">Destination</p>
              <h4>
                {destinationSystem
                  ? getSystemDisplayName(destinationSystem, isSystemDiscovered(destinationSystem))
                  : "No destination set"}
              </h4>
            </div>

            <div className="system-card route-list">
              <p className="eyebrow">Known Routes</p>

              {STAR_ROUTES.map((route) => {
                const from = resolveSystemById(safeSystems, route.from);
                const to = resolveSystemById(safeSystems, route.to);

                if (!from || !to) return null;

                return (
                  <div key={route.id} className={`route-row route-row-${route.status}`}>
                    <span>
                      {getSystemDisplayName(from, isSystemDiscovered(from))} -&gt;{" "}
                      {getSystemDisplayName(to, isSystemDiscovered(to))}
                    </span>
                    <strong>
                      {Number.isFinite(route.distanceLy) ? route.distanceLy.toFixed(1) : "?"} ly | {getRouteLabel(route.status)}
                    </strong>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
