import * as L from "leaflet";
import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { AntPath, antPath as antPathFactory } from "../plugin/main";

describe("Creates a leaflet polyline with a 'ant-path' animated flux:", () => {
  let path: L.LatLng[];

  beforeEach(() => {
    path = [L.latLng(0, 0), L.latLng(1, 1)];
  });

  it("Should use two polylines to stack in a animation", () => {
    const fakePolyline = L.polyline(path);
    const use = (jest.fn(() => fakePolyline) as unknown) as typeof L.polyline;

    new AntPath(path, { use });
    expect(use).toHaveBeenCalledTimes(2);
  });

  it("Should be spreadable into a coordinates collection", () => {
    const antPath = new AntPath(path);
    expect([...antPath]).toEqual(path);
  });

  it("Should stop and resume the animation", () => {
    const antPath = new AntPath(path);
    antPath.pause();
    expect(antPath.options.paused).toBeTruthy();

    antPath.resume();
    expect(antPath.options.paused).toBeFalsy();
  });

  it("Should reverse the animation", () => {
    const antPath = new AntPath(path);
    expect(antPath.options.reverse).toBeFalsy();

    antPath.reverse();
    expect(antPath.options.reverse).toBeTruthy();
  });

  it("Should expose a factory to create new instances", () => {
    const fabricated = antPathFactory(path);
    expect(fabricated).toEqual(expect.any(AntPath));
  });

  describe("Behave as a Functor", () => {
    it("Should return a new AntPath as result when mapped", () => {
      const antPath = new AntPath([L.latLng(0, 1), L.latLng(2, 3)]);
      const otherAntPath = antPath.map(pos => {
        const latLng = L.latLng(pos);
        return L.latLng(latLng.lat + 1, latLng.lng + 1);
      });
      expect(otherAntPath).not.toEqual(antPath);
    });

    it("Should give the mapped path its own renderer", () => {
      const original = new AntPath(path);
      const mapped = original.map(position => position);
      const firstMap = L.map(document.createElement("div"));
      const secondMap = L.map(document.createElement("div"));

      expect(mapped.options.renderer).not.toBe(original.options.renderer);
      original.addTo(firstMap);
      mapped.addTo(secondMap);
      expect(firstMap.hasLayer(original)).toBeTruthy();
      expect(secondMap.hasLayer(mapped)).toBeTruthy();
    });

    it("Should return the referent child instance as result when mapped", () => {
      class ChildAntPath extends AntPath {
        constructor(...args: ConstructorParameters<typeof AntPath>) {
          super(...args);
        }
      }

      const child = new ChildAntPath(path);
      const childCopy = child.map(pos => pos);
      expect(childCopy).toEqual(expect.any(ChildAntPath));
    });
  });

  describe("Should follow all the Layer interface", () => {
    let map: L.Map;
    beforeEach(() => {
      map = L.map(document.createElement("div"));
    });

    it("Should be able to add it to a map", () => {
      const antPath = new AntPath(path);
      expect(map.hasLayer(antPath)).toBeFalsy();

      antPath.addTo(map);
      expect(map.hasLayer(antPath)).toBeTruthy();
    });

    it("Should be removable from maps", () => {
      const antPath = new AntPath(path);
      map.addLayer(antPath);
      expect(map.hasLayer(antPath)).toBeTruthy();

      antPath.removeFrom(map);
      expect(map.hasLayer(antPath)).toBeFalsy();
    });

    it("Should be removable from the current map", () => {
      const antPath = new AntPath(path);
      map.addLayer(antPath);
      expect(map.hasLayer(antPath)).toBeTruthy();

      antPath.remove();
      expect(map.hasLayer(antPath)).toBeFalsy();
    });

    it("Should not duplicate child layers when added again", () => {
      const antPath = new AntPath(path);
      antPath.addTo(map);
      map.removeLayer(antPath);
      antPath.addTo(map);
      expect(antPath.getLayers()).toHaveLength(2);
      expect(map.hasLayer(antPath)).toBeTruthy();
    });
  });

  describe("Should follow all the L.Polygon interface:", () => {
    const options = { color: "white", pulseColor: "red" };
    const samplePath = [L.latLng(1, 2), L.latLng(3, 4)];
    let antPath: AntPath;
    beforeEach(() => {
      antPath = new AntPath(samplePath, options);
    });

    it("Should be able to provide the current latLngs", () => {
      expect(antPath.getLatLngs()).toEqual(samplePath);
    });

    it("Should be able to provide it bounds", () => {
      expect(antPath.getBounds()).toEqual(L.latLngBounds(samplePath));
    });

    it("Should be able to provide itself as a GeoJSON", () => {
      expect(antPath.toGeoJSON()).toEqual(
        expect.objectContaining({
          type: "Feature",
          geometry: expect.objectContaining({
            type: "LineString"
          })
        })
      );
    });

    it("Should be able to add new points to the path", () => {
      const coord = L.latLng(42, 42);
      antPath.addLatLng(coord);
      expect(antPath.getLatLngs()).toEqual([...samplePath, coord]);
    });

    it("Should synchronize layers when a child coordinate list is supplied", () => {
      const coord = L.latLng(42, 42);
      const [mainLayer] = antPath.getLayers() as L.Polyline[];
      antPath.addLatLng(coord, mainLayer.getLatLngs() as L.LatLng[]);

      expect(antPath.getLayers().map(layer => (layer as L.Polyline).getLatLngs())).toEqual([
        [...samplePath, coord],
        [...samplePath, coord]
      ]);
    });

    it("Should synchronize layers when the pulse coordinate list is supplied", () => {
      const coord = L.latLng(42, 42);
      const [, pulseLayer] = antPath.getLayers() as L.Polyline[];
      antPath.addLatLng(coord, pulseLayer.getLatLngs() as L.LatLng[]);

      expect(antPath.getLayers().map(layer => (layer as L.Polyline).getLatLngs())).toEqual([
        [...samplePath, coord],
        [...samplePath, coord]
      ]);
    });

    it("Should be able to set a entire new path", () => {
      const newPath = [L.latLng(0, 0), L.latLng(1, 1)];
      antPath.setLatLngs(newPath);
      expect(antPath.getLatLngs()).toEqual(newPath);
    });

    it("Should accept nested polygon coordinate paths", () => {
      const rings: L.LatLngExpression[][] = [samplePath, [L.latLng(5, 6), L.latLng(7, 8)]];
      const polygonPath = antPathFactory(rings, { use: L.polygon });

      expect(polygonPath.getLatLngs()).toEqual(rings);
      polygonPath.setLatLngs(rings);
      expect(polygonPath.getLatLngs()).toEqual(rings);
    });

    it("Should keep both child paths synchronized when splicing", () => {
      const inserted = L.latLng(5, 6);
      const removed = antPath.spliceLatLngs(0, 1, inserted);
      expect(removed).toEqual([samplePath[0]]);
      expect(antPath.getLatLngs()).toEqual([inserted, samplePath[1]]);
      expect(antPath.getLayers().map(layer => (layer as L.Polyline).getLatLngs())).toEqual([
        [inserted, samplePath[1]],
        [inserted, samplePath[1]]
      ]);
    });

    it("Should be able to set new options", () => {
      const newOptions = { color: "green" };
      antPath.setStyle(newOptions);

      expect(antPath.options.color).toEqual(newOptions.color);
      expect(antPath.options.pulseColor).toEqual(options.pulseColor);
    });

    it("Should update animation classes when style options change and after re-adding", () => {
      const testMap = L.map(document.createElement("div")).setView([0, 0], 1);
      antPath.addTo(testMap);
      antPath.setStyle({ reverse: true, hardwareAcceleration: true });

      const pulseLayer = antPath.getLayers()[1] as L.Polyline;
      expect(pulseLayer.getElement()?.classList.contains("leaflet-ant-path-reverse")).toBeTruthy();
      expect(
        pulseLayer.getElement()?.classList.contains("leaflet-ant-path-hardware-acceleration")
      ).toBeTruthy();

      testMap.removeLayer(antPath);
      antPath.addTo(testMap);
      expect(pulseLayer.getElement()?.classList.contains("leaflet-ant-path-reverse")).toBeTruthy();
      expect(
        pulseLayer.getElement()?.classList.contains("leaflet-ant-path-hardware-acceleration")
      ).toBeTruthy();
    });

    it("Should set a finite animation duration at zoom level zero", () => {
      const zoomZeroMap = L.map(document.createElement("div"), { minZoom: 0 }).setView([0, 0], 0);
      antPath.addTo(zoomZeroMap);
      zoomZeroMap.fire("zoomend");

      const pulseLayer = antPath.getLayers()[1] as L.Polyline;
      const element = pulseLayer.getElement();
      expect(element).toBeTruthy();
      expect(element?.style.animationDuration).not.toContain("Infinity");
    });

    it("Should be able to redraw the two composite paths", () => {
      const fakePolyline = L.polyline(path);
      const use = (jest.fn(() => fakePolyline) as unknown) as typeof L.polyline;
      jest.spyOn(fakePolyline, "redraw");

      new AntPath(path, { ...options, use }).redraw();
      expect(fakePolyline.redraw).toHaveBeenCalledTimes(2);
    });
  });
});
