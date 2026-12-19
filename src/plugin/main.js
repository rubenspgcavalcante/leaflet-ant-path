import * as L from "leaflet";
import _AntPath from "./components/ant-path.component";
import _antPath from "./factories/ant-path.factory";

import "../style/leaflet-ant-path.sass";

// Keep the Leaflet 1.x convenience properties where those factories exist.
if (L.Polyline) {
  L.Polyline.AntPath = _AntPath;
}
if (L.polyline) {
  L.polyline.antPath = _antPath;
}

export const AntPath = _AntPath;
export const antPath = _antPath;
export default { AntPath, antPath };
