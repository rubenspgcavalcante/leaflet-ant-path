export const including = () =>
  `<script type="module">
import { LeafletMap, Polyline, TileLayer } from "leaflet";
import { antPath } from "leaflet-ant-path";
</script>`;

export const installing = () =>
  `npm install leaflet@beta leaflet-ant-path`;

export const reactInstalling = () =>
  `npm install leaflet react react-dom react-leaflet leaflet-ant-path react-leaflet-ant-path`;

export const reactUsing = () =>
  `import { MapContainer, TileLayer } from "react-leaflet";
import { AntPath } from "react-leaflet-ant-path";

function RouteMap({ positions }) {
  return (
    <MapContainer center={positions[0]} zoom={12}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <AntPath positions={positions} options={{ color: "#287A10CC", pulseColor: "white" }} />
    </MapContainer>
  );
}`;

export const importing = () =>
  `import { AntPath, antPath } from "leaflet-ant-path";`;

export const requiring = () =>
  `import { AntPath, antPath } from "leaflet-ant-path";`;

export const withConstructor = () =>
  `const path = new AntPath(latlngs);
path.addTo(map);`;

export const withFactory = () =>
  `const path = antPath(latlngs);
path.addTo(map);`;
