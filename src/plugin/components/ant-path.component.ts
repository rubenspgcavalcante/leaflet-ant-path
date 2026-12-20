import * as L from "leaflet";

export type PolylineFactory = typeof L.polyline | typeof L.Polyline;

export interface AntPathOptions extends L.PolylineOptions {
  delay?: number;
  hardwareAcceleration?: boolean;
  paused?: boolean;
  pulseColor?: string;
  reverse?: boolean;
  use?: PolylineFactory;
}

const MAIN_LAYER: unique symbol = Symbol("main");
const PULSE_LAYER: unique symbol = Symbol("pulse");
type AntPathPolyline = L.Polyline & {
  spliceLatLngs(index: number, deleteCount: number, ...latlngs: L.LatLngExpression[]): L.LatLng[];
};

export default class AntPath extends L.FeatureGroup {
  static pathId = 0;

  [MAIN_LAYER]!: AntPathPolyline;
  [PULSE_LAYER]!: AntPathPolyline;

  declare options: AntPathOptions;
  private _path: L.LatLngExpression[];
  private _antPathMap: L.Map | null = null;
  private _animatedPathId: string;
  private _animatedPathClass = "leaflet-ant-path";
  private _reversePathClass = `${this._animatedPathClass}__reverse`;
  private _hardwareAccClass = "hardware-acceleration";
  private _defaultOptions: AntPathOptions;

  constructor(path: L.LatLngExpression[], customOptions: AntPathOptions = {}) {
    super();

    this._path = path;
    this._animatedPathId = `ant-path-${AntPath.pathId++}`;
    this._defaultOptions = {
      use: L.version.startsWith("1.") ? L.polyline : L.Polyline,
      paused: false,
      reverse: false,
      hardwareAcceleration: false,
      renderer: L.version.startsWith("1.")
        ? L.svg({pane: "overlayPane"})
        : new L.SVG({pane: "overlayPane"}),
      delay: 400,
      dashArray: "10, 20",
      weight: 5,
      opacity: 0.5,
      color: "#0000FF",
      pulseColor: "#FFFFFF"
    };
    L.Util.setOptions(this, {...this._defaultOptions, ...customOptions});
    this._mount();
  }

  map(mapper: (position: L.LatLngExpression) => L.LatLngExpression): this {
    const Species = (this.constructor as typeof AntPath)[Symbol.species] as unknown as new (
      path: L.LatLngExpression[],
      options: AntPathOptions
    ) => this;
    return new Species(this._path.map(mapper), {...this.options});
  }

  static get [Symbol.species](): typeof AntPath {
    return this;
  }

  get [Symbol.toStringTag](): string {
    return "L.Polyline.AntPath";
  }

  [Symbol.iterator](): Iterator<L.LatLngExpression> {
    return this._path[Symbol.iterator]();
  }

  private _processOptions(): {pathOpts: L.PolylineOptions; pulseOpts: AntPathOptions} {
    const {reverse, hardwareAcceleration} = this.options;
    const pathOpts: L.PolylineOptions = {...this.options};
    const pulseOpts: AntPathOptions = {...this.options};

    pulseOpts.color = pulseOpts.pulseColor || this.options.pulseColor;
    pulseOpts.className = [
      this._animatedPathClass,
      this._animatedPathId,
      reverse ? this._reversePathClass : "",
      hardwareAcceleration ? `${this._animatedPathClass}__${this._hardwareAccClass}` : ""
    ].join(" ");

    delete pathOpts.dashArray;
    if (Array.isArray(pulseOpts.dashArray)) {
      pulseOpts.dashArray = String(pulseOpts.dashArray);
    }

    return {pathOpts, pulseOpts};
  }

  private _createLayer(path: L.LatLngExpression[], options: L.PolylineOptions): AntPathPolyline {
    const use = this.options.use || L.polyline;
    if (L.version.startsWith("1.")) {
      return (use as typeof L.polyline)(path, options) as AntPathPolyline;
    }
    const PolylineClass = use as typeof L.Polyline;
    return new PolylineClass(path, options) as AntPathPolyline;
  }

  private _mount(): void {
    const {pathOpts, pulseOpts} = this._processOptions();
    this.addLayer((this[MAIN_LAYER] = this._createLayer(this._path, pathOpts)));
    this.addLayer((this[PULSE_LAYER] = this._createLayer(this._path, pulseOpts)));
  }

  private _calculateAnimationSpeed = (): void => {
    const map = this._antPathMap;
    if (this.options.paused || !map) {
      return;
    }

    const animatedPolyElements = document.getElementsByClassName(this._animatedPathId);
    const animationDuration = 1 + (this.options.delay || 0) / 3 / map.getZoom() + "s";
    const animationRules = ["-webkit-", "-moz-", "-ms-", "-o-", ""]
      .map(prefix => `${prefix}animation-duration: ${animationDuration}`)
      .join(";");

    Array.from(animatedPolyElements, element => {
      const el = element as HTMLElement;
      el.style.cssText = animationRules;
      el.setAttribute("data-animated", "true");
    });
  };

  private _pureReverse(): void {
    const el = this[PULSE_LAYER].getElement();
    if (el) {
      if (this.options.reverse) {
        el.classList.remove(this._reversePathClass);
      } else {
        el.classList.add(this._reversePathClass);
      }
    }
  }

  onAdd(map: L.Map): this {
    this._antPathMap = map;
    this._antPathMap.on("zoomend", this._calculateAnimationSpeed, this);
    this._mount();
    this._calculateAnimationSpeed();
    return this;
  }

  onRemove(map: L.Map): this {
    map.off("zoomend", this._calculateAnimationSpeed, this);
    this._antPathMap = null;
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
    const {paused, delay, reverse} = {...this.options, ...options};
    if (paused) {
      this.pause();
    } else {
      this.resume();
    }

    if (delay !== this.options.delay) {
      this.options.delay = delay || this._defaultOptions.delay;
      this._calculateAnimationSpeed();
    }
    if (typeof reverse !== "undefined" && reverse !== this.options.reverse) {
      this._pureReverse();
    }

    this.options = {...this.options, ...options};
    const {pathOpts, pulseOpts} = this._processOptions();
    this[MAIN_LAYER].setStyle(pathOpts);
    this[PULSE_LAYER].setStyle(pulseOpts);
    return this;
  }

  reverse(): this {
    this._pureReverse();
    this.options.reverse = !this.options.reverse;
    return this;
  }

  redraw(): this {
    this[MAIN_LAYER].redraw();
    this[PULSE_LAYER].redraw();
    return this;
  }

  addLatLng(latlng: L.LatLngExpression, latlngs?: L.LatLng[]): this {
    this._path = [...this._path, latlng];
    this[MAIN_LAYER].addLatLng(latlng, latlngs);
    this[PULSE_LAYER].addLatLng(latlng, latlngs);
    return this;
  }

  setLatLngs(latlngs: L.LatLngExpression[]): this {
    this._path = latlngs;
    this[MAIN_LAYER].setLatLngs(latlngs);
    this[PULSE_LAYER].setLatLngs(latlngs);
    return this;
  }

  getLatLngs(): L.LatLng[] | L.LatLng[][] | L.LatLng[][][] {
    return this[MAIN_LAYER].getLatLngs();
  }

  spliceLatLngs(index: number, deleteCount: number, ...latlngs: L.LatLngExpression[]): L.LatLng[] {
    const removed = this[MAIN_LAYER].spliceLatLngs(index, deleteCount, ...latlngs);
    this[PULSE_LAYER].spliceLatLngs(index, deleteCount, ...latlngs);
    return removed;
  }

  getBounds(): L.LatLngBounds {
    return this[MAIN_LAYER].getBounds();
  }

  toGeoJSON(precision?: number): ReturnType<L.FeatureGroup["toGeoJSON"]> {
    return this[MAIN_LAYER].toGeoJSON(precision) as unknown as ReturnType<
      L.FeatureGroup["toGeoJSON"]
    >;
  }
}
