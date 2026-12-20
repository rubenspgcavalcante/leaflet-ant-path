const vectorClasses = new Map([
  ["circle", "Circle"],
  ["polygon", "Polygon"],
  ["polyline", "Polyline"],
  ["rectangle", "Rectangle"]
]);

const formatOptions = (options, indentation = 2) => {
  const spaces = " ".repeat(indentation);
  return Object.entries(options)
    .map(([key, value]) => {
      const property = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
      const formattedValue = (JSON.stringify(value, null, 2) ?? "undefined")
        .split("\n")
        .map((line, index) => (index === 0 ? line : `${spaces}${line}`))
        .join("\n");
      return `\n${spaces}${property}: ${formattedValue},`;
    })
    .join("");
};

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

export const reactExample = ({ use, ...options }) => {
  const vectorClass = vectorClasses.get(use) ?? "Polyline";
  return `import { MapContainer, TileLayer } from "react-leaflet";
import { ${vectorClass} } from "leaflet";
import { AntPath } from "react-leaflet-ant-path";
import route from "./route.json";

export default function RouteMap() {
  return (
    <MapContainer center={route[0]} zoom={13}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <AntPath
        positions={route}
        options={{
          use: ${vectorClass},${formatOptions(options, 10)}
        }}
      />
    </MapContainer>
  );
}`;
};
