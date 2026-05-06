import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import useKeyboard from "../hooks/useKeyboard";
import {
  applyHeadingAssist,
  getNavigationData,
  getTargetPlanet,
} from "../utils/navigation";
import {
  clampVectorLength,
  getNearestPlanetProximity,
  resolvePlanetCollisions,
} from "../utils/shipMath";
import {
  applyBlackHoleGravity,
  ejectFromBlackHole,
  getDefaultBlackHoleSystems,
  getEmptyBlackHoleTelemetry,
  updateBlackHoleStressSystem,
} from "../utils/blackHole";

const SHIP_CONFIG = {
  thrust: 12,
  reverseThrust: 6,
  boostMultiplier: 1.9,
  brakeStrength: 0.86,
  drag: 0.992,
  maxSpeed: 18,
  yawSpeed: 1.75,
  pitchSpeed: 1.35,
  rollSpeed: 1.9,
};

export default function Spaceship({
  shipRef,
  planets,
  blackHole,
  targetPlanetName,
  headingAssist,
  elapsed,
  setSpeed,
  setProximity,
  setNavigation,
  setBlackHoleTelemetry,
  resetSignal,
  paused,
  maneuverCommand,
  shipPower,
  fuelAvailable = true,
}) {
  const keys = useKeyboard();

  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  const forward = useMemo(() => new THREE.Vector3(), []);

  const engineLightRef = useRef(null);
  const engineGlowRef = useRef(null);
  const lastHudUpdateRef = useRef(0);
  const lastManeuverIdRef = useRef(null);

  const initialPosition = useMemo(() => new THREE.Vector3(0, 1, 18), []);
  const initialRotation = useMemo(() => new THREE.Euler(0, Math.PI, 0), []);
  const blackHoleSystemsRef = useRef(getDefaultBlackHoleSystems());

  const safePlanets = Array.isArray(planets) ? planets : [];

  useEffect(() => {
    const ship = shipRef.current;
    if (!ship) return;

    ship.position.copy(initialPosition);
    ship.rotation.copy(initialRotation);

    velocity.current.set(0, 0, 0);

    setSpeed?.(0);
    setProximity?.(null);
    setNavigation?.(null);

    blackHoleSystemsRef.current = getDefaultBlackHoleSystems();

    setBlackHoleTelemetry?.({
      ...getEmptyBlackHoleTelemetry(),
      ...blackHoleSystemsRef.current,
    });
  }, [
    initialPosition,
    initialRotation,
    resetSignal,
    setBlackHoleTelemetry,
    setNavigation,
    setProximity,
    setSpeed,
    shipRef,
  ]);

  useEffect(() => {
    const ship = shipRef.current;
    if (!ship || !maneuverCommand?.id) return;
    if (lastManeuverIdRef.current === maneuverCommand.id) return;

    lastManeuverIdRef.current = maneuverCommand.id;

    if (maneuverCommand.type === "slingshot") {
      ship.getWorldDirection(forward);
      velocity.current.add(forward.multiplyScalar(maneuverCommand.strength || 8));
      clampVectorLength(velocity.current, SHIP_CONFIG.maxSpeed * 1.45);
    }

    if (maneuverCommand.type === "escape") {
      velocity.current.y += maneuverCommand.strength || 5;
      velocity.current.z += maneuverCommand.strength || 5;
      clampVectorLength(velocity.current, SHIP_CONFIG.maxSpeed * 1.25);
    }

    if (maneuverCommand.type === "match-velocity") {
      velocity.current.multiplyScalar(0.35);
    }
  }, [forward, maneuverCommand, shipRef]);

  useFrame(({ clock }, delta) => {
    const ship = shipRef.current;
    if (!ship) return;
    if (paused) return;

    const targetPlanet = getTargetPlanet(safePlanets, targetPlanetName);
    const enginePowerFactor = Math.max(0.68, Math.min(1.55, (shipPower?.engines || 34) / 34));

    if (headingAssist && targetPlanet) {
      applyHeadingAssist({
        ship,
        targetPlanet,
        elapsed,
        delta,
      });
    }

    const isBoosting = keys.current.ShiftLeft || keys.current.ShiftRight;
    const currentThrust =
      SHIP_CONFIG.thrust * enginePowerFactor * (isBoosting ? SHIP_CONFIG.boostMultiplier : 1);

    const hasForwardThrust = Boolean(keys.current.KeyW);
    const hasReverseThrust = Boolean(keys.current.KeyS);

    if (!headingAssist) {
      if (keys.current.KeyA) ship.rotation.y += SHIP_CONFIG.yawSpeed * delta;
      if (keys.current.KeyD) ship.rotation.y -= SHIP_CONFIG.yawSpeed * delta;
      if (keys.current.ArrowUp) ship.rotation.x += SHIP_CONFIG.pitchSpeed * delta;
      if (keys.current.ArrowDown) ship.rotation.x -= SHIP_CONFIG.pitchSpeed * delta;
      if (keys.current.KeyQ) ship.rotation.z += SHIP_CONFIG.rollSpeed * delta;
      if (keys.current.KeyE) ship.rotation.z -= SHIP_CONFIG.rollSpeed * delta;
    } else {
      if (keys.current.KeyQ) ship.rotation.z += SHIP_CONFIG.rollSpeed * delta;
      if (keys.current.KeyE) ship.rotation.z -= SHIP_CONFIG.rollSpeed * delta;
    }

    if (hasForwardThrust && fuelAvailable) {
      ship.getWorldDirection(forward);
      velocity.current.add(forward.multiplyScalar(currentThrust * delta));
    }

    if (hasReverseThrust && fuelAvailable) {
      ship.getWorldDirection(forward);
      velocity.current.add(forward.multiplyScalar(-SHIP_CONFIG.reverseThrust * delta));
    }

    if (keys.current.Space) {
      velocity.current.multiplyScalar(SHIP_CONFIG.brakeStrength);
    }

    const rawBlackHoleTelemetry = blackHole
      ? applyBlackHoleGravity({
          ship,
          shipVelocity: velocity.current,
          blackHole,
          delta,
        })
      : getEmptyBlackHoleTelemetry();

    const updatedBlackHoleSystems = updateBlackHoleStressSystem({
      telemetry: rawBlackHoleTelemetry,
      previousSystems: blackHoleSystemsRef.current,
      delta,
    });

    blackHoleSystemsRef.current = updatedBlackHoleSystems;

    const blackHoleTelemetry = {
      ...rawBlackHoleTelemetry,
      ...updatedBlackHoleSystems,
    };

    if (blackHole && blackHoleTelemetry.captured) {
      ejectFromBlackHole({
        ship,
        shipVelocity: velocity.current,
        blackHole,
        safePosition: initialPosition,
      });
    }

    velocity.current.multiplyScalar(SHIP_CONFIG.drag);
    clampVectorLength(velocity.current, SHIP_CONFIG.maxSpeed * enginePowerFactor);

    ship.position.addScaledVector(velocity.current, delta);

    const collisionPlanet = resolvePlanetCollisions({
      ship,
      shipVelocity: velocity.current,
      planets: safePlanets,
      elapsed,
    });

    const speed = velocity.current.length() * 100;
    setSpeed?.(speed);

    if (
      clock.elapsedTime - lastHudUpdateRef.current >= 0.1 ||
      collisionPlanet ||
      blackHoleTelemetry.captured
    ) {
      const proximity = getNearestPlanetProximity({
        shipPosition: ship.position,
        shipVelocity: velocity.current,
        planets: safePlanets,
        elapsed,
        collisionPlanet,
      });

      const navigation = getNavigationData({
        ship,
        targetPlanet,
        elapsed,
      });

      setProximity?.(proximity);
      setNavigation?.(navigation);
      setBlackHoleTelemetry?.(blackHoleTelemetry);

      lastHudUpdateRef.current = clock.elapsedTime;
    }

    const enginePower = hasForwardThrust ? (isBoosting ? 2.6 : 1.5) : 0.55;

    if (engineLightRef.current) {
      engineLightRef.current.intensity = THREE.MathUtils.lerp(
        engineLightRef.current.intensity,
        enginePower,
        0.18
      );
    }

    if (engineGlowRef.current) {
      const glowScale = hasForwardThrust ? (isBoosting ? 1.4 : 1.05) : 0.55;

      engineGlowRef.current.scale.setScalar(
        THREE.MathUtils.lerp(engineGlowRef.current.scale.x, glowScale, 0.18)
      );
    }
  });

  return (
    <group ref={shipRef} position={[0, 1, 18]} rotation={[0, Math.PI, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.35, 1.25, 4]} />
        <meshStandardMaterial
          color="#dce7ff"
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      <mesh position={[0, -0.15, 0.28]} scale={[1.35, 0.08, 0.45]}>
        <boxGeometry />
        <meshStandardMaterial
          color="#6fa8ff"
          metalness={0.28}
          roughness={0.35}
        />
      </mesh>

      <mesh position={[0, 0, 0.74]} ref={engineGlowRef}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshBasicMaterial color="#76aaff" transparent opacity={0.7} />
      </mesh>

      <pointLight
        ref={engineLightRef}
        position={[0, 0, 0.85]}
        intensity={0.55}
        color="#78aaff"
        distance={5}
      />
    </group>
  );
}

