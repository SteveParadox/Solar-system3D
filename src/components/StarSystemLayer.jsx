function getSystemLabel(system, discovered) {
  if (discovered) return system.displayName || system.name;
  return "Unclassified Signal";
}

export default function StarSystemLayer({
  systems = [],
  selectedSystemId,
  destinationSystemId,
  currentSystemId,
  discoveredSystemIds,
  onSelectSystem,
}) {
  const discoveredSet = new Set(discoveredSystemIds || []);

  return (
    <div className="mw-system-layer">
      {systems.map((system) => {
        const discovered = system.discovered || discoveredSet.has(system.id);

        return (
          <button
            key={system.id}
            className={[
              "mw-system-node",
              discovered ? "discovered" : "undiscovered",
              selectedSystemId === system.id ? "selected" : "",
              destinationSystemId === system.id ? "destination" : "",
              currentSystemId === system.id ? "current" : "",
              system.generated ? "generated" : "curated",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ left: `${system.x}%`, top: `${system.y}%` }}
            onClick={() => onSelectSystem?.(system.id)}
          >
            <span className="star-core" />
            <span className="star-label">{getSystemLabel(system, discovered)}</span>
          </button>
        );
      })}
    </div>
  );
}
