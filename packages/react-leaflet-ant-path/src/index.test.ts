import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import AntPath from "./index.js";

const mockMap = {};
const mockUseMap = jest.fn(() => mockMap);
const mockAntPath = jest.fn();

jest.mock("react-leaflet", () => ({ useMap: () => mockUseMap() }));
jest.mock("leaflet-ant-path", () => ({ antPath: (...args: unknown[]) => mockAntPath(...args) }), {
  virtual: true
});

type TestLayer = {
  addTo: jest.Mock;
  removeFrom: jest.Mock;
  setLatLngs: jest.Mock;
  setStyle: jest.Mock;
  on: jest.Mock;
  off: jest.Mock;
};

const makeLayer = (): TestLayer => ({
  addTo: jest.fn(),
  removeFrom: jest.fn(),
  setLatLngs: jest.fn(),
  setStyle: jest.fn(),
  on: jest.fn(),
  off: jest.fn()
});

const createHarness = () => {
  const root = createRoot(document.createElement("div"));
  const render = async (props: Record<string, unknown>) => {
    await act(async () => root.render(createElement(AntPath, props)));
  };
  const unmount = async () => {
    await act(async () => root.unmount());
  };
  return { render, unmount };
};

describe("React Leaflet AntPath", () => {
  beforeAll(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  });

  beforeEach(() => {
    mockUseMap.mockClear();
    mockAntPath.mockReset();
    mockAntPath.mockImplementation(() => makeLayer());
  });

  it("creates and adds a Leaflet layer, then removes it on unmount", async () => {
    const layer = makeLayer();
    mockAntPath.mockReturnValue(layer);
    const positions: [number, number][] = [[0, 0], [1, 1]];
    const options = { color: "blue" };
    const harness = createHarness();

    await harness.render({ positions, options });

    expect(mockUseMap).toHaveBeenCalledTimes(1);
    expect(mockAntPath).toHaveBeenCalledWith(positions, options);
    expect(layer.addTo).toHaveBeenCalledWith(mockMap);
    expect(layer.setLatLngs).not.toHaveBeenCalled();
    expect(layer.setStyle).not.toHaveBeenCalled();

    await harness.unmount();

    expect(layer.removeFrom).toHaveBeenCalledWith(mockMap);
  });

  it("updates positions and options without recreating the Leaflet layer", async () => {
    const layer = makeLayer();
    mockAntPath.mockReturnValue(layer);
    const firstPositions: [number, number][] = [[0, 0], [1, 1]];
    const nextPositions: [number, number][] = [[0, 0], [2, 2]];
    const firstOptions = { color: "blue" };
    const nextOptions = { color: "red" };
    const harness = createHarness();

    await harness.render({ positions: firstPositions, options: firstOptions });
    await harness.render({ positions: nextPositions, options: nextOptions });

    expect(mockAntPath).toHaveBeenCalledTimes(1);
    expect(layer.setLatLngs).toHaveBeenCalledTimes(1);
    expect(layer.setLatLngs).toHaveBeenCalledWith(nextPositions);
    expect(layer.setStyle).toHaveBeenCalledTimes(1);
    expect(layer.setStyle).toHaveBeenCalledWith(nextOptions);

    await harness.unmount();
  });

  it("clears options when the options prop is removed", async () => {
    const layer = makeLayer();
    mockAntPath.mockReturnValue(layer);
    const positions: [number, number][] = [[0, 0], [1, 1]];
    const harness = createHarness();

    await harness.render({ positions, options: { color: "blue" } });
    await harness.render({ positions });

    expect(layer.setStyle).toHaveBeenCalledWith({});

    await harness.unmount();
  });

  it("recreates the layer when the vector factory changes", async () => {
    const firstLayer = makeLayer();
    const nextLayer = makeLayer();
    mockAntPath.mockReturnValueOnce(firstLayer).mockReturnValueOnce(nextLayer);
    const positions: [number, number][] = [[0, 0], [1, 1]];
    const firstVector = {};
    const nextVector = {};
    const harness = createHarness();

    await harness.render({ positions, options: { use: firstVector } });
    await harness.render({ positions, options: { use: nextVector } });

    expect(mockAntPath).toHaveBeenCalledTimes(2);
    expect(mockAntPath).toHaveBeenLastCalledWith(positions, { use: nextVector });
    expect(firstLayer.removeFrom).toHaveBeenCalledWith(mockMap);
    expect(nextLayer.addTo).toHaveBeenCalledWith(mockMap);

    await harness.unmount();
    expect(nextLayer.removeFrom).toHaveBeenCalledWith(mockMap);
  });

  it("moves the layer when the React Leaflet map changes", async () => {
    const firstLayer = makeLayer();
    const nextLayer = makeLayer();
    const nextMap = {};
    mockAntPath.mockReturnValueOnce(firstLayer).mockReturnValueOnce(nextLayer);
    const positions: [number, number][] = [[0, 0], [1, 1]];
    const harness = createHarness();

    await harness.render({ positions });
    mockUseMap.mockReturnValue(nextMap);
    await harness.render({ positions });

    expect(firstLayer.removeFrom).toHaveBeenCalledWith(mockMap);
    expect(nextLayer.addTo).toHaveBeenCalledWith(nextMap);

    await harness.unmount();
    expect(nextLayer.removeFrom).toHaveBeenCalledWith(nextMap);
  });

  it("registers, replaces, and removes event handlers", async () => {
    const layer = makeLayer();
    mockAntPath.mockReturnValue(layer);
    const positions: [number, number][] = [[0, 0], [1, 1]];
    const firstHandler = jest.fn();
    const nextHandler = jest.fn();
    const harness = createHarness();

    await harness.render({ positions, eventHandlers: { click: firstHandler } });
    expect(layer.on).toHaveBeenCalledWith("click", firstHandler);

    await harness.render({ positions, eventHandlers: { click: nextHandler } });
    expect(layer.off).toHaveBeenCalledWith("click", firstHandler);
    expect(layer.on).toHaveBeenLastCalledWith("click", nextHandler);

    await harness.unmount();
    expect(layer.off).toHaveBeenLastCalledWith("click", nextHandler);
  });
});
