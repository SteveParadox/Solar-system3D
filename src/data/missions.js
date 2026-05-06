export const MISSIONS = [
  {
    id: "earth-approach",
    title: "Earth Approach",
    targetPlanet: "Earth",
    description: "Set Earth as your target and enter a safe approach zone without colliding.",
    requirements: {
      maxSurfaceDistance: 1.8,
      maxSpeed: 520,
      startDistance: 18,
    },
    reward: "Earth approach log unlocked.",
  },
  {
    id: "mars-flyby",
    title: "Mars Close Flyby",
    targetPlanet: "Mars",
    description: "Reach Mars with controlled speed and stay outside the collision boundary.",
    requirements: {
      maxSurfaceDistance: 2.2,
      maxSpeed: 700,
      startDistance: 24,
    },
    reward: "Mars survey note recorded.",
  },
  {
    id: "mercury-hotshot",
    title: "Mercury Hotshot Pass",
    targetPlanet: "Mercury",
    description: "Perform a fast close pass near Mercury without impact.",
    requirements: {
      maxSurfaceDistance: 1.6,
      minSpeed: 650,
      startDistance: 20,
    },
    reward: "High-speed pilot badge unlocked.",
  },
];