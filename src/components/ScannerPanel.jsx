export default function ScannerPanel({
  scannerStatus,
  onLongRangeScan,
  onRegionScan,
  onDeepScan,
}) {
  return (
    <div className="system-card scanner-panel">
      <p className="eyebrow">Scanner Panel</p>
      <p className="system-description">{scannerStatus || "Idle"}</p>

      <div className="scanner-actions">
        <button className="galaxy-primary-button" onClick={onLongRangeScan}>
          Long-Range Scan
        </button>
        <button className="galaxy-primary-button" onClick={onRegionScan}>
          Region Scan
        </button>
        <button className="galaxy-primary-button" onClick={onDeepScan}>
          Deep Scan
        </button>
      </div>
    </div>
  );
}
