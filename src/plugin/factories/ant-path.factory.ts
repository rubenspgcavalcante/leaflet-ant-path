import * as L from "leaflet";
import AntPath, {AntPathOptions} from "../components/ant-path.component";

export default function antPath(
  path: L.LatLngExpression[],
  options?: AntPathOptions
): AntPath {
  return Reflect.construct(AntPath, [path, options]) as AntPath;
}
