import { AntPath } from "../../src/plugin/main";
import * as L from "leaflet";
import type { AntPathOptions } from "../../src/plugin/components/ant-path.component";

export default class CustomAntPath extends AntPath {
  constructor(path: L.LatLngExpression[], options: AntPathOptions = {}) {
    super(path, { ...options, color: "red" });
  }
}
