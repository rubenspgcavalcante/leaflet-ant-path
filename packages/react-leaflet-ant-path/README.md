# React Leaflet Ant Path

[![react-leaflet-ant-path npm version](https://img.shields.io/npm/v/react-leaflet-ant-path)](https://www.npmjs.com/package/react-leaflet-ant-path)

`react-leaflet-ant-path` provides the `AntPath` React component for the
[`leaflet-ant-path`](https://www.npmjs.com/package/leaflet-ant-path) layer.

**[Open the live demo](https://rubenspgcavalcante.github.io/leaflet-ant-path) to
try the React Leaflet example.**

## Compatibility

Use Leaflet 1.9 with React Leaflet 5, or Leaflet 2 with React Leaflet 6. The
component package supports React 19 and Leaflet Ant Path 2. It follows React
Leaflet's custom path component API and forwards normal path layer props such as
`eventHandlers` and `pane`.

## Install

```sh
npm install leaflet react react-dom react-leaflet leaflet-ant-path react-leaflet-ant-path
```

Import Leaflet's stylesheet in your application, then render `AntPath` inside a
React Leaflet map container:

```tsx
import { MapContainer, TileLayer } from "react-leaflet";
import { AntPath } from "react-leaflet-ant-path";

const positions: [number, number][] = [
  [51.505, -0.09],
  [51.51, -0.08],
  [51.515, -0.1],
];

export function RouteMap() {
  return (
    <MapContainer center={positions[0]} zoom={13}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <AntPath
        positions={positions}
        options={{ color: "#2563eb", pulseColor: "#fff", delay: 400 }}
      />
    </MapContainer>
  );
}
```

`positions` and `options` match the Leaflet package API. The adapter updates the
layer when either prop changes. See the main package guide and the live demo for
the available path options.
