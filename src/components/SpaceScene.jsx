import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import Planet from "./Planet";
import OrbitRing from "./OrbitRing";
import Spaceship from "./Spaceship";
import FollowCamera from "./FollowCamera";
import TargetLine from "./TargetLine";
import AsteroidBelt from "./AsteroidBelt";
import BlackHole from "./BlackHole";
import GravityField from "./GravityField";
import BlackHoleCameraDistortion from "./BlackHoleCameraDistortion";
import StarBody from "./StarBody";
import SpaceStation from "./SpaceStation";
import SystemHazards from "./SystemHazards";
import SystemPhenomena from "./SystemPhenomena";
import DeepSpaceEnvironment from "./DeepSpaceEnvironment";

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

export default function SpaceScene({
  activeSystem,
  selectedPlanet,
  setSelectedPlanet,
  setSpeed,
  setProximity,
  setNavigation,
  setBlackHoleTelemetry,
  blackHoleTelemetry,
  followShip,
  headingAssist,
  resetSignal,
  probes,
  paused,
  cameraFov,
  maneuverCommand,
  shipPower,
  fuelAvailable,
}) {
  const [elapsed, setElapsed] = useState(0);
  const shipRef = useRef(null);

  const stars = asArray(activeSystem?.stars);
  const planets = asArray(activeSystem?.planets);
  const asteroidBelts = asArray(activeSystem?.asteroidBelts);
  const stations = asArray(activeSystem?.stations);
  const hazards = asArray(activeSystem?.hazards);
  const blackHoles = asArray(activeSystem?.blackHoles);
  const primaryBlackHole = blackHoles[0] || null;

  useFrame((_, delta) => {
    if (paused) return;
    setElapsed((time) => time + delta);
  });

  return (
    <>
      <color attach="background" args={["#02030a"]} />
      <fog attach="fog" args={["#02030a", 35, 140]} />
      <ambientLight intensity={stars.length > 0 ? 0.16 : 0.36} />

      <Stars
        radius={150}
        depth={70}
        count={12000}
        factor={4}
        saturation={0}
        fade
        speed={0.35}
      />

      <DeepSpaceEnvironment activeSystem={activeSystem} elapsed={elapsed} />

      {stars.map((star, index) => (
        <StarBody key={star.id || star.name || `star-${index}`} star={star} />
      ))}

      {stars.length > 0 && <GravityField />}

      <SystemHazards hazards={hazards} />
      <SystemPhenomena activeSystem={activeSystem} elapsed={elapsed} probes={probes} />

      {planets.map((planet, index) => (
        <group key={planet.id || planet.name || `planet-${index}`}>
          <OrbitRing radius={planet.distance} orbitTilt={planet.orbitTilt || 0} />
          <Planet planet={planet} elapsed={elapsed} onSelect={setSelectedPlanet} />
        </group>
      ))}

      {asteroidBelts.map((belt, index) => (
        <AsteroidBelt
          key={belt.id || belt.name || `belt-${index}`}
          config={belt}
          elapsed={elapsed}
        />
      ))}

      {blackHoles.map((blackHole, index) => (
        <BlackHole key={blackHole.id || blackHole.name || `bh-${index}`} blackHole={blackHole} />
      ))}

      {stations.map((station, index) => (
        <SpaceStation
          key={station.id || station.name || `station-${index}`}
          station={station}
        />
      ))}

      <TargetLine
        shipRef={shipRef}
        planets={planets}
        targetPlanetName={selectedPlanet}
        elapsed={elapsed}
      />

      <Spaceship
        shipRef={shipRef}
        planets={planets}
        blackHole={primaryBlackHole}
        targetPlanetName={selectedPlanet}
        headingAssist={headingAssist}
        elapsed={elapsed}
        setSpeed={setSpeed}
        setProximity={setProximity}
        setNavigation={setNavigation}
        setBlackHoleTelemetry={setBlackHoleTelemetry}
        resetSignal={resetSignal}
        paused={paused}
        maneuverCommand={maneuverCommand}
        shipPower={shipPower}
        fuelAvailable={fuelAvailable}
      />

      <FollowCamera targetRef={shipRef} enabled={followShip} />
      <BlackHoleCameraDistortion telemetry={blackHoleTelemetry} />
      <CameraSettings cameraFov={cameraFov} />

      <OrbitControls enabled={!followShip} enableDamping dampingFactor={0.08} />
    </>
  );
}

function CameraSettings({ cameraFov }) {
  const { camera } = useThree();

  useFrame(() => {
    if (!camera || !Number.isFinite(cameraFov)) return;
    if (Math.abs(camera.fov - cameraFov) < 0.01) return;
    camera.fov = cameraFov;
    camera.updateProjectionMatrix();
  });

  return null;
}

