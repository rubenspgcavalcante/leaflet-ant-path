import React, { PureComponent } from "react";
import { Circle, Polygon, Polyline, Rectangle } from "leaflet";

import Map from "modules/ui/components/Map";
import AntPathLayer from "modules/ui/components/AntPathLayer";
import { AppRoutesProvider } from "modules/core/index";
import Controls from "./Controls";
import CodeDemo from "./stateless/CodeDemo";
import HowToInstall from "./stateless/HowToInstall";
import { POLYLINE } from "../../../utils/vectors.constant";

const vectorClasses = {
  circle: Circle,
  polygon: Polygon,
  polyline: Polyline,
  rectangle: Rectangle,
};

export default class OptionsSample extends PureComponent {
  componentDidMount() {
    this.props.loadVector(POLYLINE);
  }

  render() {
    const { vectors, options, updateOptions, loadVector, resetOptions } = this.props;
    const latLngs = vectors[options.use] || null;

    return (
      <main className="route-atlas">
        <section aria-label="Interactive route survey" className="survey-board">
          <div className="survey-plate">
            <div className="survey-plate__head">
              <div>
                <h1>Route survey</h1>
              </div>
              <div className="route-key">
                <span /> Animated path
              </div>
            </div>
            <div className="survey-map-frame">
              {latLngs ? (
                <Map latLngBounds={latLngs}>
                  <AntPathLayer
                    key={options.use}
                    positions={latLngs}
                    options={{ ...options, use: vectorClasses[options.use] }}
                  />
                </Map>
              ) : (
                <div className="map-loading">Preparing route geometry…</div>
              )}
              <span aria-hidden="true" className="map-coordinate map-coordinate--top">
                03° 43′ S
              </span>
              <span aria-hidden="true" className="map-coordinate map-coordinate--side">
                038° 30′ W
              </span>
            </div>
            <div className="survey-plate__foot">
              <span>Route geometry · {options.use}</span>
              <span>OpenStreetMap</span>
              <span className="survey-live">
                <i /> Animation active
              </span>
            </div>
          </div>

          <aside aria-label="Route instruments" className="instrument-panel">
            <Controls
              onReset={resetOptions}
              options={options}
              loadVector={loadVector}
              updateOptions={updateOptions}
            />
            <div className="instrument-install">
              <AppRoutesProvider>
                <HowToInstall />
              </AppRoutesProvider>
            </div>
          </aside>
        </section>

        <section aria-labelledby="usage-heading" className="usage-section">
          <div className="section-heading">
            <div>
              <h2 id="usage-heading">Use this route in your project</h2>
            </div>
            <p>Change an instrument above to update the example.</p>
          </div>
          <CodeDemo options={options} />
        </section>
      </main>
    );
  }
}
