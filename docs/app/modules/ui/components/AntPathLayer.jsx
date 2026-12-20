import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import { antPath } from "leaflet-ant-path";

export default function AntPathLayer({ positions, options }) {
  const map = useMap();
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = antPath(positions, options);
    layer.addTo(map);
    layerRef.current = layer;

    return () => {
      map.removeLayer(layer);
      layerRef.current = null;
    };
  }, [map, options.use]);

  useEffect(() => {
    if (layerRef.current) {
      layerRef.current.setLatLngs(positions);
      layerRef.current.setStyle(options);
    }
  }, [options, positions]);

  return null;
}
