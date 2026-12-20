const vectorClasses = new Map([
  ["circle", "Circle"],
  ["polygon", "Polygon"],
  ["polyline", "Polyline"],
  ["rectangle", "Rectangle"]
]);

const formatOptions = options => JSON.stringify(options, null, 2).replace(/^\{|\}$/g, "");

export const es6 = ({ use, ...options }) => {
  const vectorClass = vectorClasses.get(use) ?? "Polyline";
  return `import { LeafletMap, TileLayer, ${vectorClass} } from "leaflet";
import { antPath } from "leaflet-ant-path";
import route from "./route.json";

const path = antPath(route, {
  use: ${vectorClass},${formatOptions(options)}
});

const map = new LeafletMap("map").setView([0, 0], 13);
new TileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

path.addTo(map);
map.fitBounds(path.getBounds());`;
};
