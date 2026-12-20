import * as L from "leaflet";

export type VectorFactory =
  | typeof L.polyline
  | typeof L.Polyline
  | typeof L.polygon
  | typeof L.Polygon
  | typeof L.rectangle
  | typeof L.Rectangle
  | typeof L.circle
  | typeof L.Circle
  | typeof L.circleMarker
  | typeof L.CircleMarker;

export type AntPathCoordinates =
  | L.LatLngExpression[]
  | L.LatLngExpression[][]
  | L.LatLngExpression[][][];
export type AntPathInput = AntPathCoordinates | L.LatLngExpression | L.LatLngBounds;

export interface AntPathOptions extends L.PolylineOptions {
  delay?: number;
  hardwareAcceleration?: boolean;
  paused?: boolean;
  pulseColor?: string;
  reverse?: boolean;
  radius?: number;
  use?: VectorFactory;
}

const MAIN_LAYER: unique symbol = Symbol("main");
const PULSE_LAYER: unique symbol = Symbol("pulse");
type AntPathPolyline = L.Polyline & {
  spliceLatLngs(index: number, deleteCount: number, ...latlngs: L.LatLngExpression[]): L.LatLng[];
};

function isLatLngExpression(value: unknown): value is L.LatLngExpression {
  if (value instanceof L.LatLng) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.length >= 2 && typeof value[0] === "number" && typeof value[1] === "number";
  }
  return typeof value === "object" && value !== null && "lat" in value && "lng" in value;
}

function leafletV1PolylineFactory(): typeof L.polyline {
  const factory = Reflect.get(L, "polyline") as typeof L.polyline | undefined;
  if (!factory) {
    throw new Error("Leaflet 1's polyline factory is unavailable.");
  }
  return factory;
}

function createLatLng(expression: L.LatLngExpression): L.LatLng {
  if (expression instanceof L.LatLng) {
    return expression;
  }
  if (Array.isArray(expression)) {
    return new L.LatLng(expression[0], expression[1], expression[2]);
  }
  const {lat, lng, alt} = expression as L.LatLngLiteral;
  return new L.LatLng(lat, lng, alt);
}

function mapAntPathInput(
  input: AntPathInput,
  mapper: (position: L.LatLngExpression) => L.LatLngExpression
): AntPathInput {
  if (input instanceof L.LatLngBounds) {
    return new L.LatLngBounds(mapper(input.getSouthWest()), mapper(input.getNorthEast()));
  }
  if (isLatLngExpression(input)) {
    return mapper(input);
  }
  return input.map(position =>
    isLatLngExpression(position)
      ? mapper(position)
      : mapAntPathInput(position as AntPathInput, mapper)
  ) as AntPathCoordinates;
}

function cloneAntPathInput(input: AntPathInput): AntPathInput {
  if (input instanceof L.LatLngBounds) {
    return new L.LatLngBounds(input.getSouthWest(), input.getNorthEast());
  }
  if (isLatLngExpression(input)) {
    return input;
  }
  return input.map(position => cloneAntPathInput(position as AntPathInput)) as AntPathCoordinates;
}

function findParallelLatLngs(
  source: L.LatLng[] | L.LatLng[][] | L.LatLng[][][],
  mirror: L.LatLng[] | L.LatLng[][] | L.LatLng[][][],
  target: L.LatLng[]
): L.LatLng[] | undefined {
  if (source === target) {
    return mirror as L.LatLng[];
  }
  if (source.length !== mirror.length || source.length === 0) {
    return undefined;
  }
  const first = source[0];
  if (first instanceof L.LatLng) {
    return undefined;
  }
  const mirrorFirst = mirror[0];
  if (mirrorFirst instanceof L.LatLng) {
    return undefined;
  }
  for (let index = 0; index < source.length; index += 1) {
    const match = findParallelLatLngs(
      source[index] as L.LatLng[] | L.LatLng[][] | L.LatLng[][][],
      mirror[index] as L.LatLng[] | L.LatLng[][] | L.LatLng[][][],
      target
    );
    if (match) {
      return match;
    }
  }
  return undefined;
}

export default class AntPath extends L.FeatureGroup {
  static pathId = 0;

  [MAIN_LAYER]!: AntPathPolyline;
  [PULSE_LAYER]!: AntPathPolyline;

  declare options: AntPathOptions;
  private _vectorInput: AntPathInput;
  private _antPathMap: L.Map | null = null;
  private _animatedPathId: string;
  private _animatedPathClass = "leaflet-ant-path";
  private _reversePathClass = `${this._animatedPathClass}-reverse`;
  private _hardwareAccClass = `${this._animatedPathClass}-hardware-acceleration`;
  private _defaultOptions: AntPathOptions;

  constructor(path: AntPathInput, customOptions: AntPathOptions = {}) {
    super();

    this._vectorInput = cloneAntPathInput(path);
    this._animatedPathId = `ant-path-${AntPath.pathId++}`;
    this._defaultOptions = {
      use: this._isLeafletV1() ? leafletV1PolylineFactory() : L.Polyline,
      paused: false,
      reverse: false,
      hardwareAcceleration: false,
      renderer: this._createRenderer(),
      delay: 400,
      dashArray: "10, 20",
      weight: 5,
      opacity: 0.5,
      color: "#0000FF",
      pulseColor: "#FFFFFF"
    };
    L.Util.setOptions(this, { ...this._defaultOptions, ...customOptions });
    this._mount();
  }

  private _isLeafletV1(): boolean {
    return L.version.charAt(0) === "1";
  }

  private _createRenderer(source?: L.Renderer): L.Renderer {
    const options = source ? { ...source.options } : { pane: "overlayPane" };
    if (source) {
      const RendererClass = source.constructor as new (options?: L.RendererOptions) => L.Renderer;
      return new RendererClass(options);
    }
    return this._isLeafletV1() ? L.svg(options) : new L.SVG(options);
  }

  map(mapper: (position: L.LatLngExpression) => L.LatLngExpression): this {
    const Species = ((this.constructor as typeof AntPath)[Symbol.species] as unknown) as new (
      path: AntPathInput,
      options: AntPathOptions
    ) => this;
    return new Species(mapAntPathInput(this._vectorInput, mapper), {
      ...this.options,
      renderer: this._createRenderer(this.options.renderer)
    });
  }

  static get [Symbol.species](): typeof AntPath {
    return this;
  }

  get [Symbol.toStringTag](): string {
    return "L.Polyline.AntPath";
  }

  [Symbol.iterator](): Iterator<L.LatLngExpression> {
    const positions: L.LatLngExpression[] = [];
    const collect = (input: AntPathInput): void => {
      if (input instanceof L.LatLngBounds) {
        positions.push(input.getSouthWest(), input.getNorthEast());
        return;
      }
      if (isLatLngExpression(input)) {
        positions.push(input);
        return;
      }
      input.forEach(position => collect(position as AntPathInput));
    };
    collect(this._vectorInput);
    return positions[Symbol.iterator]();
  }

  private _processOptions(): { pathOpts: L.PolylineOptions; pulseOpts: AntPathOptions } {
    const { reverse, hardwareAcceleration } = this.options;
    const pathOpts: L.PolylineOptions = { ...this.options };
    const pulseOpts: AntPathOptions = { ...this.options };

    pulseOpts.color = pulseOpts.pulseColor || this.options.pulseColor;
    pulseOpts.className = [
      this._animatedPathClass,
      this._animatedPathId,
      reverse ? this._reversePathClass : "",
      hardwareAcceleration ? this._hardwareAccClass : ""
    ].join(" ");

    delete pathOpts.dashArray;
    if (Array.isArray(pulseOpts.dashArray)) {
      pulseOpts.dashArray = String(pulseOpts.dashArray);
    }

    return { pathOpts, pulseOpts };
  }

  private _createLayer(path: AntPathInput, options: AntPathOptions): AntPathPolyline {
    const use = this.options.use || (this._isLeafletV1() ? leafletV1PolylineFactory() : L.Polyline);
    const independentPath = cloneAntPathInput(path);
    if (this._isLeafletV1()) {
      const factory = use as (input: AntPathInput, style: AntPathOptions) => L.Polyline;
      return factory(independentPath, options) as AntPathPolyline;
    }
    const PolylineClass = use as new (input: AntPathInput, style: AntPathOptions) => L.Polyline;
    return new (PolylineClass as typeof L.Polyline)(
      independentPath as L.LatLngExpression[],
      options
    ) as AntPathPolyline;
  }

  private _mount(): void {
    const { pathOpts, pulseOpts } = this._processOptions();
    this.addLayer((this[MAIN_LAYER] = this._createLayer(this._vectorInput, pathOpts)));
    this.addLayer((this[PULSE_LAYER] = this._createLayer(this._vectorInput, pulseOpts)));
  }

  private _calculateAnimationSpeed = (): void => {
    const map = this._antPathMap;
    if (this.options.paused || !map) {
      return;
    }

    const animatedPolyElements = document.getElementsByClassName(this._animatedPathId);
    const zoom = Math.max(map.getZoom(), 1);
    const duration = 1 + (this.options.delay || 0) / 3 / zoom;
    const animationDuration = `${isFinite(duration) ? duration : 1}s`;
    for (let index = 0; index < animatedPolyElements.length; index += 1) {
      const el = animatedPolyElements[index] as HTMLElement;
      el.style.animationDuration = animationDuration;
      el.setAttribute("data-animated", "true");
    }
  };

  private _applyAnimationClasses(): void {
    const el = this[PULSE_LAYER].getElement();
    if (el) {
      if (this.options.reverse) {
        el.classList.add(this._reversePathClass);
      } else {
        el.classList.remove(this._reversePathClass);
      }
      if (this.options.hardwareAcceleration) {
        el.classList.add(this._hardwareAccClass);
      } else {
        el.classList.remove(this._hardwareAccClass);
      }
    }
  }

  onAdd(map: L.Map): this {
    this._antPathMap = map;
    this._antPathMap.on("zoomend", this._calculateAnimationSpeed, this);
    super.onAdd(map);
    this._applyAnimationClasses();
    this._calculateAnimationSpeed();
    return this;
  }

  onRemove(map: L.Map): this {
    map.off("zoomend", this._calculateAnimationSpeed, this);
    this._antPathMap = null;
    super.onRemove(map);
    return this;
  }

  pause(): boolean {
    if (this.options.paused) {
      return false;
    }
    const el = this[PULSE_LAYER].getElement();
    this.options.paused = true;
    if (el) {
      el.removeAttribute("style");
      el.setAttribute("data-animated", "true");
    }
    return true;
  }

  resume(): boolean {
    if (!this.options.paused) {
      return false;
    }
    this.options.paused = false;
    this._calculateAnimationSpeed();
    return true;
  }

  bringToFront(): this {
    this[MAIN_LAYER].bringToFront();
    this[PULSE_LAYER].bringToFront();
    return this;
  }

  bringToBack(): this {
    this[PULSE_LAYER].bringToBack();
    this[MAIN_LAYER].bringToBack();
    return this;
  }

  removeFrom(map: L.Map): this {
    if (map.hasLayer(this)) {
      map.removeLayer(this);
    }
    return this;
  }

  setStyle(options: AntPathOptions): this {
    const { paused, delay } = { ...this.options, ...options };
    if (paused) {
      this.pause();
    } else {
      this.resume();
    }

    const previousDelay = this.options.delay;
    this.options = { ...this.options, ...options };
    if (typeof delay !== "undefined") {
      this.options.delay = delay || this._defaultOptions.delay;
    }
    if (this.options.delay !== previousDelay) {
      this._calculateAnimationSpeed();
    }
    const { pathOpts, pulseOpts } = this._processOptions();
    this[MAIN_LAYER].setStyle(pathOpts);
    this[PULSE_LAYER].setStyle(pulseOpts);
    this._applyAnimationClasses();
    return this;
  }

  reverse(): this {
    this.options.reverse = !this.options.reverse;
    this._applyAnimationClasses();
    return this;
  }

  redraw(): this {
    this[MAIN_LAYER].redraw();
    this[PULSE_LAYER].redraw();
    return this;
  }

  addLatLng(latlng: L.LatLngExpression, latlngs?: L.LatLng[]): this {
    if (latlngs) {
      const mainLatLngs = this[MAIN_LAYER].getLatLngs();
      const pulseLatLngs = this[PULSE_LAYER].getLatLngs();
      const pulseTarget = findParallelLatLngs(mainLatLngs, pulseLatLngs, latlngs);
      const mainTarget = pulseTarget
        ? latlngs
        : findParallelLatLngs(pulseLatLngs, mainLatLngs, latlngs);
      if (!mainTarget) {
        throw new Error("latlngs must be a coordinate list from one of this path's layers");
      }
      if (pulseTarget) {
        this[MAIN_LAYER].addLatLng(latlng, mainTarget);
        this[PULSE_LAYER].addLatLng(latlng, pulseTarget);
      } else {
        this[PULSE_LAYER].addLatLng(latlng, latlngs);
        this[MAIN_LAYER].addLatLng(latlng, mainTarget);
      }
    } else {
      this[MAIN_LAYER].addLatLng(latlng);
      this[PULSE_LAYER].addLatLng(latlng);
    }
    this._vectorInput = cloneAntPathInput(this[MAIN_LAYER].getLatLngs() as AntPathCoordinates);
    return this;
  }

  setLatLngs(latlngs: AntPathCoordinates): this {
    this._vectorInput = cloneAntPathInput(latlngs);
    this[MAIN_LAYER].setLatLngs(cloneAntPathInput(latlngs) as AntPathCoordinates);
    this[PULSE_LAYER].setLatLngs(cloneAntPathInput(latlngs) as AntPathCoordinates);
    return this;
  }

  getLatLngs(): L.LatLng[] | L.LatLng[][] | L.LatLng[][][] {
    return this[MAIN_LAYER].getLatLngs();
  }

  spliceLatLngs(index: number, deleteCount: number, ...latlngs: L.LatLngExpression[]): L.LatLng[] {
    const current = this[MAIN_LAYER].getLatLngs();
    if (!Array.isArray(current) || (current.length > 0 && !(current[0] instanceof L.LatLng))) {
      throw new Error("spliceLatLngs only supports a flat path");
    }
    const flatPath = current as L.LatLng[];
    const nextPath = [...flatPath];
    const removed = nextPath.splice(index, deleteCount, ...latlngs.map(createLatLng));
    this._vectorInput = nextPath;
    this[MAIN_LAYER].setLatLngs(nextPath);
    this[PULSE_LAYER].setLatLngs(nextPath);
    return removed;
  }

  getBounds(): L.LatLngBounds {
    return this[MAIN_LAYER].getBounds();
  }

  toGeoJSON(precision?: number): ReturnType<L.FeatureGroup["toGeoJSON"]> {
    return (this[MAIN_LAYER].toGeoJSON(precision) as unknown) as ReturnType<
      L.FeatureGroup["toGeoJSON"]
    >;
  }
}
