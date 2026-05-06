export default function DiscoveryLog({ entries = [] }) {
  return (
    <div className="system-card route-list">
      <p className="eyebrow">Discovery Log</p>
      {entries.length === 0 && (
        <p className="system-description">No scans recorded yet.</p>
      )}
      {entries.map((entry) => (
        <div key={entry.id} className="route-row route-row-risky">
          <span>{entry.title}</span>
          <strong>{entry.summary}</strong>
        </div>
      ))}
    </div>
  );
}
