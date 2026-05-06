import { getRouteClassName } from "../utils/galaxyRoutes";

export default function GalaxyRouteLayer({ routes = [], nodesById = {}, svgClassName = "galaxy-routes" }) {
  return (
    <svg className={svgClassName} viewBox="0 0 100 100" aria-hidden="true">
      {routes.map((route) => {
        const fromNode = nodesById[route.from];
        const toNode = nodesById[route.to];
        if (!fromNode || !toNode) return null;

        return (
          <line
            key={route.id}
            x1={fromNode.x}
            y1={fromNode.y}
            x2={toNode.x}
            y2={toNode.y}
            className={`galaxy-route ${getRouteClassName(route.status)}`}
          />
        );
      })}
    </svg>
  );
}
