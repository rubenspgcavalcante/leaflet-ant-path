import AntPath, { AntPathInput, AntPathOptions } from "../components/ant-path.component";

export default function antPath(path: AntPathInput, options?: AntPathOptions): AntPath {
  return Reflect.construct(AntPath, [path, options]) as AntPath;
}
