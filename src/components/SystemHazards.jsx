import { Html } from "@react-three/drei";

function getHazardColor(type) {
  switch (type) {
    case "radiation":
      return "#ffd166";
    case "gravity-shear":
      return "#ff5f8f";
    case "sensor-interference":
      return "#b48cff";
    case "cold":
      return "#8ed8ff";
    case "unknown":
    default:
      return "#d8b4ff";
  }
}

function getHazardPosition(hazard) {
  if (!Array.isArray(hazard?.position) || hazard.position.length < 3) {
    return [0, 0, 0];
  }

  return hazard.position;
}

export default function SystemHazards({ hazards = [] }) {
  const safeHazards = Array.isArray(hazards) ? hazards : [];
  if (safeHazards.length === 0) return null;

  return (
    <>
      {safeHazards.map((hazard, index) => {
        const radius = Number.isFinite(hazard?.radius) ? hazard.radius : 10;
        const position = getHazardPosition(hazard);
        const label = hazard?.name || "Unknown Hazard";

        return (
          <group key={hazard?.id || hazard?.name || `hazard-${index}`} position={position}>
            <mesh>
              <sphereGeometry args={[radius, 64, 64]} />
              <meshBasicMaterial
                color={getHazardColor(hazard?.type)}
                transparent
                opacity={0.035}
                depthWrite={false}
              />
            </mesh>

            <Html position={[0, radius * 0.22, radius]} center>
              <div className="hazard-label">{label}</div>
            </Html>
          </group>
        );
      })}
    </>
  );
}

