import { useMemo } from "react";

function createBackgroundPoints(seed = 17, count = 180) {
  let value = seed;
  const points = [];

  for (let index = 0; index < count; index += 1) {
    value = (value * 1664525 + 1013904223) % 4294967296;
    const x = (value / 4294967296) * 100;

    value = (value * 1664525 + 1013904223) % 4294967296;
    const y = (value / 4294967296) * 100;

    value = (value * 1664525 + 1013904223) % 4294967296;
    const size = 0.3 + (value / 4294967296) * 1.6;

    value = (value * 1664525 + 1013904223) % 4294967296;
    const opacity = 0.25 + (value / 4294967296) * 0.7;

    points.push({ id: index, x, y, size, opacity });
  }

  return points;
}

export default function MilkyWayBackdrop({ mode = "flight", visualTheme }) {
  const points = useMemo(() => createBackgroundPoints(31, 180), []);

  const intensity = mode === "map" ? 1 : 0.55;

  const primaryColor = visualTheme?.primaryColor || "#87bfff";
  const secondaryColor = visualTheme?.secondaryColor || "#d6ecff";
  const hazeColor = visualTheme?.hazeColor || "#7db5ff";
  const dustColor = visualTheme?.dustColor || "#3e5b83";

  return (
    <div
      className={`milky-way-backdrop mode-${mode}`}
      style={{
        "--mw-primary": primaryColor,
        "--mw-secondary": secondaryColor,
        "--mw-haze": hazeColor,
        "--mw-dust": dustColor,
        "--mw-intensity": String(intensity),
      }}
      aria-hidden="true"
    >
      <div className="mw-core-glow" />
      <div className="mw-spiral-arms" />
      <div className="mw-dust-lanes" />
      <div className="mw-far-haze" />

      <svg className="mw-star-points" viewBox="0 0 100 100" preserveAspectRatio="none">
        {points.map((point) => (
          <circle
            key={point.id}
            cx={point.x}
            cy={point.y}
            r={point.size * (mode === "map" ? 1.2 : 1)}
            fill="var(--mw-secondary)"
            opacity={point.opacity * intensity * 0.7}
          />
        ))}
      </svg>
    </div>
  );
}
