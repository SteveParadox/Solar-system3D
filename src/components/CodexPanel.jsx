import { useMemo, useState } from "react";

export default function CodexPanel({ entries = [] }) {
  const [open, setOpen] = useState(false);

  const discoveredEntries = useMemo(
    () => entries.filter((entry) => entry.discovered),
    [entries]
  );

  return (
    <div className="system-card codex-panel">
      <div className="codex-header-row">
        <p className="eyebrow">Galactic Codex</p>
        <button className="galaxy-primary-button" onClick={() => setOpen((value) => !value)}>
          {open ? "Hide Codex" : "Show Codex"}
        </button>
      </div>

      {open && (
        <div className="codex-list">
          {discoveredEntries.length === 0 && (
            <p className="system-description">No codex entries discovered yet.</p>
          )}
          {discoveredEntries.map((entry) => (
            <div key={entry.id} className="route-row route-row-safe">
              <span>{entry.category}: {entry.title}</span>
              <strong>{entry.summary}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
