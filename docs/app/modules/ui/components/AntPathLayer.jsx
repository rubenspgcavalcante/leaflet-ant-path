import { AntPath } from "react-leaflet-ant-path";

export default function AntPathLayer({ positions, options }) {
  return <AntPath positions={positions} options={options} />;
}
