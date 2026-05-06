export default function GalacticRegionNode({
  region,
  isSelected,
  isCurrent,
  isDiscovered,
  onSelect,
}) {
  if (!region) return null;

  return (
    <button
      className={[
        "galaxy-region-node",
        isDiscovered ? "discovered" : "undiscovered",
        isSelected ? "selected" : "",
        isCurrent ? "current" : "",
        region.lockedReason ? "locked" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ left: `${region.position.x}%`, top: `${region.position.y}%` }}
      onClick={() => onSelect?.(region.id)}
      title={region.name}
    >
      <span className="region-core" />
      <span className="region-label">{isDiscovered ? region.name : "Unknown Region"}</span>
    </button>
  );
}
