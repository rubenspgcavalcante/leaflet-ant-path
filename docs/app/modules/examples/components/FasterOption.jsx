import React, { PureComponent } from "react";

import MapView from "modules/ui/components/Map";
import AntPathLayer from "modules/ui/components/AntPathLayer";
import Card from "modules/ui/components/stateless/Card";
import { DRIVING, TRANSIT } from "../utils/constants";

const route = (type) => `berlin-postdam_${type}`;

const colors = new Map([
  [DRIVING, "red"],
  [TRANSIT, "purple"],
]);

const pathsOpts = new Map([
  [route(DRIVING), { color: colors.get(DRIVING), delay: 800 }],
  [route(TRANSIT), { color: colors.get(TRANSIT), delay: 300 }],
]);

export default class FasterOption extends PureComponent {
  static _allRoutesLoaded(routes) {
    const routeNames = new Set(Object.keys(routes.data));
    return routeNames.has(route(DRIVING)) && routeNames.has(route(TRANSIT));
  }

  componentDidMount() {
    [DRIVING, TRANSIT].forEach((type) => this.props.loadRoute(route(type)));
  }

  render() {
    const { routes } = this.props;
    const routeEntries = Object.entries(routes.data);
    const routeData = new Map(routeEntries);
    const drivingRoute = routeData.get(route(DRIVING));
    const transitRoute = routeData.get(route(TRANSIT));
    let latLngs;

    if (FasterOption._allRoutesLoaded(routes)) {
      latLngs = [...drivingRoute, ...transitRoute];
    }

    return (
      <Card title="Defining the faster route: car vs. public transport">
        {latLngs ? (
          <MapView latLngBounds={latLngs}>
            {routeEntries.map(([routeName, positions]) => (
              <AntPathLayer
                key={routeName}
                positions={positions}
                options={pathsOpts.get(routeName)}
              />
            ))}
          </MapView>
        ) : null}
        <div className="trip-type is-pulled-right">
          <small style={{ color: colors.get(DRIVING) }}>
            <span className="icon is-small">
              <i className="fa fa-car" />
            </span>{" "}
            Car
          </small>
          <small style={{ color: colors.get(TRANSIT) }}>
            <span className="icon is-small">
              <i className="fa fa-train" />
            </span>{" "}
            Public Transport
          </small>
        </div>
      </Card>
    );
  }
}
