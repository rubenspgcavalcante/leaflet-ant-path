# Leaflet Ant Path

<p align="center">
  <img src="assets/ant-path-logo.png" alt="Leaflet Ant Path logo" width="420" />
</p>

<p align="center">
  <a href="https://rubenspgcavalcante.github.io/leaflet-ant-path"><strong>Open the interactive demo →</strong></a>
</p>

<p align="center">
  <a href="https://rubenspgcavalcante.github.io/leaflet-ant-path">
    <img src="assets/ant-path-demo.gif" alt="Animated ant path example; open the live demo" width="480" />
  </a>
</p>

Leaflet Ant Path animates paths on Leaflet maps. This repository contains the
Leaflet plugin, its React Leaflet adapter, and the interactive demo and docs.

| Workspace | npm package |
| --- | --- |
| [`packages/leaflet-ant-path`](https://github.com/rubenspgcavalcante/leaflet-ant-path/tree/master/packages/leaflet-ant-path) | [![leaflet-ant-path npm version](https://img.shields.io/npm/v/leaflet-ant-path)](https://www.npmjs.com/package/leaflet-ant-path) |
| [`packages/react-leaflet-ant-path`](https://github.com/rubenspgcavalcante/leaflet-ant-path/tree/master/packages/react-leaflet-ant-path) | [![react-leaflet-ant-path npm version](https://img.shields.io/npm/v/react-leaflet-ant-path)](https://www.npmjs.com/package/react-leaflet-ant-path) |
| [`docs`](https://github.com/rubenspgcavalcante/leaflet-ant-path/tree/master/docs) | Private demo and documentation site |

The root uses Yarn Classic workspaces. Install dependencies and run the checks
from the repository root:

```sh
yarn install --frozen-lockfile
yarn test
yarn typecheck
yarn lint
yarn build
yarn dev
```

## Using with React Leaflet

Install both packages with a compatible Leaflet and React Leaflet version:

```sh
npm install leaflet react react-dom react-leaflet leaflet-ant-path react-leaflet-ant-path
```

For Leaflet 1.9, use React Leaflet 5. For Leaflet 2, use React Leaflet 6.
The React adapter is an ESM TypeScript package and exports `AntPath` as a named
and default component:

```tsx
import { MapContainer, TileLayer } from "react-leaflet";
import { AntPath } from "react-leaflet-ant-path";

export function RouteMap({ positions }) {
  return (
    <MapContainer center={positions[0]} zoom={12}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <AntPath positions={positions} options={{ color: "blue", pulseColor: "white" }} />
    </MapContainer>
  );
}
```

The [live demo](https://rubenspgcavalcante.github.io/leaflet-ant-path) includes
examples for both the ESM library and React Leaflet adapter.

See the package guides in [`packages/leaflet-ant-path/README.md`](packages/leaflet-ant-path/README.md)
and [`packages/react-leaflet-ant-path/README.md`](packages/react-leaflet-ant-path/README.md).

## Releases

The two npm packages release independently from GitHub Actions. Create a tag
matching the package and version, for example `leaflet-ant-path@v2.2.0` or
`react-leaflet-ant-path@v2.0.0`. The workflow verifies the tag against that
workspace's `package.json` before publishing. See [publishing instructions](.github/PUBLISHING.md).
