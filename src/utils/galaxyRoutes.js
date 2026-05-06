export function getRouteKey(route) {
  return `${route.from}->${route.to}`;
}

export function isRouteAvailable(route) {
  return !["locked", "restricted"].includes(route.status);
}

export function getRouteClassName(status) {
  switch (status) {
    case "stable":
      return "route-stable";
    case "risky":
      return "route-risky";
    case "unstable":
      return "route-unstable";
    case "locked":
      return "route-locked";
    case "restricted":
      return "route-restricted";
    case "anomaly":
      return "route-anomaly";
    default:
      return "route-unknown";
  }
}

export function findDirectRoute(routes, fromId, toId) {
  return (
    routes.find(
      (route) =>
        (route.from === fromId && route.to === toId) ||
        (route.from === toId && route.to === fromId)
    ) || null
  );
}

export function buildTravelPlan({ routes, fromId, toId }) {
  const directRoute = findDirectRoute(routes, fromId, toId);

  if (!directRoute) {
    return {
      available: false,
      reason: "No direct route currently charted.",
      route: null,
    };
  }

  return {
    available: isRouteAvailable(directRoute),
    reason: directRoute.unlockRequirement || null,
    route: directRoute,
  };
}
