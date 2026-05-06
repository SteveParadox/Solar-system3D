import { useState } from "react";
import {
  formatAlignment,
  formatApproachSpeed,
  formatBlackHoleDistance,
  formatDistance,
  formatGravityShear,
  formatMissionProgress,
  formatPercent,
  formatPullStrength,
  formatSpeed,
  formatTidalStress,
} from "../utils/formatters";

const SAFE_BLACK_HOLE_TELEMETRY = {
  name: null,
  status: "clear",
  captured: false,
  centerDistance: null,
  eventHorizonDistance: null,
  pullStrength: 0,
  tidalStress: "low",
  hullStrain: 0,
  gravityShear: 0,
  hullIntegrity: 100,
};

function getProximityStatusLabel(status) {
  switch (status) {
    case "collision":
      return "Impact detected";
    case "danger":
      return "Dangerous approach";
    case "warning":
      return "Close proximity";
    default:
      return "Clear";
  }
}

function getNavigationStatusLabel(status) {
  switch (status) {
    case "locked":
      return "Target locked";
    case "aligning":
      return "Aligning";
    case "off-course":
      return "Off course";
    default:
      return "No target";
  }
}

function getMissionStatusLabel(status) {
  switch (status) {
    case "complete":
      return "Mission complete";
    case "collision":
      return "Collision recovery needed";
    case "set-target":
      return "Set mission target";
    case "approach":
      return "Approach target";
    case "adjust-speed":
      return "Adjust speed";
    case "almost":
      return "Almost there";
    default:
      return "Mission idle";
  }
}

function getBlackHoleStatusLabel(status) {
  switch (status) {
    case "event-horizon":
      return "Event horizon breach";
    case "critical":
      return "Critical gravity";
    case "warning":
      return "Gravity warning";
    case "gravity-well":
      return "Gravity well";
    default:
      return "Stable space";
  }
}

export default function HUD({
  missions,
  selectedMissionId,
  setSelectedMissionId,
  activeMission,
  missionProgress,
  completedMissionIds,
  missionLog,
  setMissionTarget,

  selectedPlanet,
  speed,
  proximity,
  navigation,
  blackHoleTelemetry,

  followShip,
  headingAssist,
  setFollowShip,
  setHeadingAssist,
  resetSimulation,
  galaxyStatus,
}) {
  const [showGalaxyStatus, setShowGalaxyStatus] = useState(false);

  const safeMissions = Array.isArray(missions) ? missions : [];
  const safeCompletedMissionIds = Array.isArray(completedMissionIds)
    ? completedMissionIds
    : [];
  const safeMissionLog = Array.isArray(missionLog) ? missionLog : [];

  const safeBlackHoleTelemetry = {
    ...SAFE_BLACK_HOLE_TELEMETRY,
    ...(blackHoleTelemetry || {}),
  };

  const proximityStatus = proximity?.status || "clear";
  const navigationStatus = navigation?.status || "no-target";
  const missionStatus = missionProgress?.status || "idle";
  const blackHoleStatus = safeBlackHoleTelemetry.status || "clear";
  const tidalStress = safeBlackHoleTelemetry.tidalStress || "low";

  const alignmentPercent = Math.max(0, navigation?.alignment || 0) * 100;
  const missionPercent =
    Math.max(0, Math.min(1, missionProgress?.progress || 0)) * 100;

  return (
    <section className="hud">
      <div className="hud-panel hud-title-panel">
        <h1>Celestial Survey Vessel</h1>
        <p>
          Flight telemetry, mission tracking, gravity warnings, and local target guidance.
        </p>
      </div>

      <div className="hud-crosshair" aria-hidden="true">
        <div />
      </div>

      <div className="hud-bottom-row">
        <div className="hud-panel hud-stats-panel">
          <div className="mission-section">
            <div className="mission-header-row">
              <label htmlFor="mission-select">Mission</label>

              <select
                id="mission-select"
                value={selectedMissionId || ""}
                onChange={(event) => setSelectedMissionId?.(event.target.value)}
                disabled={safeMissions.length === 0}
              >
                {safeMissions.length === 0 && (
                  <option value="">No missions available</option>
                )}

                {safeMissions.map((mission) => (
                  <option key={mission.id} value={mission.id}>
                    {safeCompletedMissionIds.includes(mission.id) ? "[DONE] " : ""}
                    {mission.title}
                  </option>
                ))}
              </select>
            </div>

            <p className="mission-description">
              {activeMission?.description || "No mission selected."}
            </p>

            <p className="mission-requirement">
              <span>Goal:</span> {missionProgress?.requirementText || "--"}
            </p>

            <div className="mission-progress-row">
              <strong>{formatMissionProgress(missionProgress?.progress || 0)}</strong>
              <span>{getMissionStatusLabel(missionStatus)}</span>
            </div>

            <div className="mission-meter">
              <div style={{ width: `${missionPercent}%` }} />
            </div>
          </div>

          <div className="hud-grid-two telemetry-section">
            <p>
              <span>Speed:</span> {formatSpeed(speed)}
            </p>
            <p>
              <span>Nearest:</span> {proximity?.nearestPlanet || "Scanning..."}
            </p>
            <p>
              <span>Surface distance:</span> {formatDistance(proximity?.surfaceDistance)}
            </p>
            <p>
              <span>Approach speed:</span> {formatApproachSpeed(proximity?.approachSpeed)}
            </p>
          </div>

          <div className="nav-section">
            <p>
              <span>Target:</span> {selectedPlanet || "None"}
            </p>
            <p>
              <span>Target distance:</span> {formatDistance(navigation?.surfaceDistance)}
            </p>
            <p>
              <span>Heading alignment:</span> {formatAlignment(navigation?.alignment)}
            </p>

            <div className="alignment-meter">
              <div style={{ width: `${alignmentPercent}%` }} />
            </div>
          </div>

          <div className="black-hole-section">
            <p>
              <span>Black hole:</span> {safeBlackHoleTelemetry.name || "None detected"}
            </p>
            <p>
              <span>Event horizon distance:</span>{" "}
              {formatBlackHoleDistance(safeBlackHoleTelemetry.eventHorizonDistance)}
            </p>
            <p>
              <span>Gravity pull:</span> {formatPullStrength(safeBlackHoleTelemetry.pullStrength)}
            </p>

            <div className="tidal-system">
              <div className="tidal-header-row">
                <span>Tidal Stress</span>
                <strong>{formatTidalStress(safeBlackHoleTelemetry.tidalStress)}</strong>
              </div>

              <div className={`tidal-badge tidal-${tidalStress}`}>
                {formatTidalStress(safeBlackHoleTelemetry.tidalStress)}
              </div>

              <p>
                <span>Gravity shear:</span> {formatGravityShear(safeBlackHoleTelemetry.gravityShear)}
              </p>
              <p>
                <span>Hull strain:</span> {formatPercent(safeBlackHoleTelemetry.hullStrain)}
              </p>
              <p>
                <span>Hull integrity:</span> {formatPercent(safeBlackHoleTelemetry.hullIntegrity)}
              </p>

              <div className="strain-meter">
                <div
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min(100, safeBlackHoleTelemetry.hullStrain || 0)
                    )}%`,
                  }}
                />
              </div>

              <div className="hull-meter">
                <div
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min(100, safeBlackHoleTelemetry.hullIntegrity ?? 100)
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="galaxy-status-panel">
            <button
              className="hud-button hud-button-secondary"
              onClick={() => setShowGalaxyStatus((value) => !value)}
            >
              Galaxy Status: {showGalaxyStatus ? "Hide" : "Show"}
            </button>

            {showGalaxyStatus && (
              <div className="galaxy-status-grid">
                <p>
                  <span>Current region:</span> {galaxyStatus?.currentRegion || "Unknown"}
                </p>
                <p>
                  <span>Current system:</span> {galaxyStatus?.currentSystem || "Unknown"}
                </p>
                <p>
                  <span>Destination:</span> {galaxyStatus?.selectedDestination || "None"}
                </p>
                <p>
                  <span>Route:</span> {galaxyStatus?.routeStatus || "none"}
                </p>
                <p>
                  <span>Distance from Sol:</span> {Number(galaxyStatus?.distanceFromSol || 0).toFixed(1)} ly
                </p>
                <p>
                  <span>Discovery:</span> {galaxyStatus?.discoveryCount || "0/0"}
                </p>
                <p>
                  <span>Scanner:</span> {galaxyStatus?.scannerStatus || "Idle"}
                </p>
                <p>
                  <span>Scans logged:</span> {galaxyStatus?.scanCount ?? 0}
                </p>
                <p>
                  <span>Warp range:</span> {galaxyStatus?.warpRange || "Placeholder"}
                </p>
              </div>
            )}
          </div>

          <div className="status-row">
            <div className={`status-pill status-${proximityStatus}`}>
              {getProximityStatusLabel(proximityStatus)}
            </div>

            <div className={`status-pill nav-status-${navigationStatus}`}>
              {getNavigationStatusLabel(navigationStatus)}
            </div>

            <div className={`status-pill mission-status-${missionStatus}`}>
              {getMissionStatusLabel(missionStatus)}
            </div>

            <div className={`status-pill black-hole-status-${blackHoleStatus}`}>
              {getBlackHoleStatusLabel(blackHoleStatus)}
            </div>

            <div className={`status-pill tidal-status-${tidalStress}`}>
              Tidal: {formatTidalStress(tidalStress)}
            </div>
          </div>

          {safeMissionLog.length > 0 && (
            <div className="mission-log">
              <h2>Mission Log</h2>

              {safeMissionLog.map((entry) => (
                <p key={entry.id}>
                  <span>{entry.time}</span> {entry.message}
                </p>
              ))}
            </div>
          )}

          <div className="camera-view-panel">
            <p className="camera-view-title">
              <span>Camera view:</span> {followShip ? "Follow Ship" : "Free Orbit"}
            </p>
          </div>

        </div>

        <div className="hud-actions">
          <button className="hud-button" onClick={() => setMissionTarget?.()}>
            Set Mission Target
          </button>

          <button className="hud-button" onClick={() => setFollowShip?.((value) => !value)}>
            Camera: {followShip ? "Follow Ship" : "Free Orbit"}
          </button>

          <button
            className="hud-button"
            onClick={() => setHeadingAssist?.((value) => !value)}
          >
            Assist: {headingAssist ? "On" : "Off"}
          </button>

          <button className="hud-button hud-button-danger" onClick={() => resetSimulation?.()}>
            Reset Ship
          </button>
        </div>
      </div>
    </section>
  );
}
