import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import AntPath from "./index.js";

const mockMap = {
  addLayer: jest.fn(),
  removeLayer: jest.fn()
};
const mockLayer = {
  on: jest.fn(),
  off: jest.fn(),
  setLatLngs: jest.fn(),
  setStyle: jest.fn(),
  addTo: jest.fn(),
  removeFrom: jest.fn()
};

jest.mock("react-leaflet", () => ({ useMap: () => mockMap }));
jest.mock("leaflet-ant-path", () => ({ antPath: () => mockLayer }), { virtual: true });

describe("React Leaflet AntPath", () => {
  it("adds, updates, and removes its Leaflet layer", async () => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
    const element = document.createElement("div");
    const root = createRoot(element);
    const firstPositions: [number, number][] = [[0, 0], [1, 1]];
    const nextPositions: [number, number][] = [[0, 0], [2, 2]];
    const firstOptions = { color: "blue" };
    const nextOptions = { color: "red" };

    await act(async () => {
      root.render(createElement(AntPath, { positions: firstPositions, options: firstOptions }));
    });
    expect(mockLayer.addTo).toHaveBeenCalledWith(mockMap);

    await act(async () => {
      root.render(createElement(AntPath, { positions: nextPositions, options: nextOptions }));
    });
    expect(mockLayer.setLatLngs).toHaveBeenCalledWith(nextPositions);
    expect(mockLayer.setStyle).toHaveBeenCalledWith(nextOptions);

    await act(async () => root.unmount());
    expect(mockLayer.removeFrom).toHaveBeenCalledWith(mockMap);
  });
});
