/* eslint-disable @typescript-eslint/no-namespace */
import * as L from "leaflet";
import AntPathClass from "./components/ant-path.component";
import type {AntPathInput, AntPathOptions} from "./components/ant-path.component";
import antPathFactory from "./factories/ant-path.factory";

declare module "leaflet" {
  namespace Polyline {
    let AntPath: typeof AntPathClass;
  }

  namespace polyline {
    let antPath: typeof antPathFactory;
  }
}

// Preserve the Leaflet 1.x convenience properties for consumers who use them.
if (L.Polyline) {
  L.Polyline.AntPath = AntPathClass;
}
const leafletV1Polyline = Reflect.get(L, "polyline") as typeof L.polyline | undefined;
if (leafletV1Polyline) {
  leafletV1Polyline.antPath = antPathFactory;
}

export {AntPathClass as AntPath, antPathFactory as antPath};
export type {AntPathInput, AntPathOptions};
export default {AntPath: AntPathClass, antPath: antPathFactory};
