import { MISSIONS } from "../data/missions";

export function getMissionById(missionId) {
  return MISSIONS.find((mission) => mission.id === missionId) || MISSIONS[0] || null;
}

export function getMissionProgress({ mission, speed, proximity, navigation }) {
  if (!mission) return null;

  const requirements = mission.requirements;
  const targetMatches = navigation?.targetPlanet === mission.targetPlanet;
  const surfaceDistance = targetMatches ? navigation?.surfaceDistance : null;
  const isColliding = proximity?.status === "collision";

  const distanceProgress = getDistanceProgress({
    surfaceDistance,
    startDistance: requirements.startDistance,
  });

  const speedOk = isSpeedRequirementMet({ speed, requirements });
  const withinDistance =
    typeof surfaceDistance === "number" && surfaceDistance <= requirements.maxSurfaceDistance;

  const progress = clamp01(
    (targetMatches ? 0.2 : 0) +
      distanceProgress * 0.6 +
      (speedOk ? 0.2 : 0)
  );

  const complete = targetMatches && withinDistance && speedOk && !isColliding;

  return {
    missionId: mission.id,
    targetPlanet: mission.targetPlanet,
    progress: complete ? 1 : progress,
    status: getMissionStatus({ targetMatches, withinDistance, speedOk, isColliding, complete }),
    requirementText: getRequirementText(mission),
    targetMatches,
    withinDistance,
    speedOk,
    isColliding,
  };
}

function getDistanceProgress({ surfaceDistance, startDistance }) {
  if (typeof surfaceDistance !== "number") return 0;
  return clamp01(1 - surfaceDistance / startDistance);
}

function isSpeedRequirementMet({ speed, requirements }) {
  if (typeof speed !== "number") return false;

  if (typeof requirements.maxSpeed === "number") {
    return speed <= requirements.maxSpeed;
  }

  if (typeof requirements.minSpeed === "number") {
    return speed >= requirements.minSpeed;
  }

  return true;
}

function getRequirementText(mission) {
  const requirements = mission.requirements;
  const distanceText = `within ${requirements.maxSurfaceDistance} sim units of ${mission.targetPlanet}`;

  if (typeof requirements.maxSpeed === "number") {
    return `${distanceText}, speed under ${requirements.maxSpeed} km/s`;
  }

  if (typeof requirements.minSpeed === "number") {
    return `${distanceText}, speed over ${requirements.minSpeed} km/s`;
  }

  return distanceText;
}

function getMissionStatus({ targetMatches, withinDistance, speedOk, isColliding, complete }) {
  if (complete) return "complete";
  if (isColliding) return "collision";
  if (!targetMatches) return "set-target";
  if (!withinDistance) return "approach";
  if (!speedOk) return "adjust-speed";
  return "almost";
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}