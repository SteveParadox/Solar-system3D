export default function WarpOverlay({ warpState }) {
  if (!warpState || warpState.phase === "idle") return null;

  const progress = Math.max(0, Math.min(100, warpState.progress || 0));

  return (
    <div className={`warp-overlay warp-${warpState.phase}`} aria-live="polite">
      <div className="warp-tunnel" />
      <div className="warp-card">
        <p className="eyebrow">Warp Core</p>
        <h2>{getWarpTitle(warpState.phase)}</h2>
        <p>{warpState.message || "Synchronizing translation field."}</p>
        {warpState.phase === "charging" && (
          <div className="warp-meter">
            <div style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>
    </div>
  );
}

function getWarpTitle(phase) {
  switch (phase) {
    case "charging":
      return "Charging Jump";
    case "jumping":
      return "Translation";
    case "failed":
      return "Jump Failed";
    case "cooldown":
      return "Core Cooldown";
    default:
      return "Warp Ready";
  }
}
