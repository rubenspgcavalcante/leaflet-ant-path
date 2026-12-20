export const including = () =>
  `<script type="module">
import { LeafletMap, Polyline, TileLayer } from "leaflet";
import { antPath } from "leaflet-ant-path";
</script>`;

export const installing = () =>
  `npm install leaflet@beta react-leaflet@next leaflet-ant-path`;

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
