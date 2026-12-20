import { useEffect, useRef } from "react";
import type { LeafletEventHandlerFn } from "leaflet";
import { useMap } from "react-leaflet";
import { antPath } from "leaflet-ant-path";
import type { AntPathInput, AntPathOptions } from "leaflet-ant-path";

export interface AntPathProps {
  positions: AntPathInput;
  options?: AntPathOptions;
  eventHandlers?: Record<string, LeafletEventHandlerFn>;
}

type AntPathLayer = ReturnType<typeof antPath>;

function AntPathComponent({ positions, options, eventHandlers }: AntPathProps): null {
  const map = useMap();
  const layerRef = useRef<AntPathLayer | null>(null);
  const propsRef = useRef({ positions, options });

  useEffect(() => {
    const layer = antPath(positions, options);
    layerRef.current = layer;
    propsRef.current = { positions, options };
    layer.addTo(map);

    return () => {
      layer.removeFrom(map);
      layerRef.current = null;
    };
  }, [map, options?.use]);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) {
      return;
    }

    if (propsRef.current.positions !== positions) {
      layer.setLatLngs(positions as Parameters<AntPathLayer["setLatLngs"]>[0]);
    }
    if (propsRef.current.options !== options) {
      layer.setStyle(options ?? {});
    }
    propsRef.current = { positions, options };
  }, [positions, options]);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || !eventHandlers) {
      return;
    }

    for (const [eventName, handler] of Object.entries(eventHandlers)) {
      layer.on(eventName, handler);
    }
    return () => {
      for (const [eventName, handler] of Object.entries(eventHandlers)) {
        layer.off(eventName, handler);
      }
    };
  }, [eventHandlers, map, options?.use]);

  return null;
}

export const AntPath = AntPathComponent;
export default AntPathComponent;

export type { AntPathInput, AntPathOptions };
