import * as L from "leaflet";

export default class MyMap extends L.Map {
  constructor(id: string, title: string, container: HTMLElement) {
    container.appendChild(MyMap._renderContainer(id, title));
    super(id, { preferCanvas: true });

    L.tileLayer("http://{s}.tile.osm.org/{z}/{x}/{y}.png", {
      attribution: "&copy; <a href='http://osm.org/copyright'>OpenStreetMap</a> contributors"
    }).addTo(this);
  }

  addLayer(layer: L.Layer): this {
    super.addLayer(layer);
    const boundsLayer = layer as L.Layer & {getBounds?: () => L.LatLngBounds};
    if (boundsLayer.getBounds) {
      super.fitBounds(boundsLayer.getBounds());
    }
    return this;
  }

  static _renderContainer(id: string, title: string): HTMLElement {
    const template = `<div class="col m6 s12">
            <div class="card">
                <div class="card-content">
                    <span class="card-title">${title}</span>
                    <div id="${id}" class="map-container"></div>
                </div>
            </div>
        </div>`;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = template;

    return wrapper.firstElementChild as HTMLElement;
  }
}
