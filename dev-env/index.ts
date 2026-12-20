import { AntPath } from "../src/plugin/main";
import * as L from "leaflet";
import "../src/plugin/styles";
import CustomAntPath from "./components/custom-ant-path";
import MyMap from "./components/my-map";
import Logger from "./components/logger";
import pathData from "./sample-path.json";

import "materialize-css/dist/css/materialize.min.css";
import "leaflet/dist/leaflet.css";
import "./style/dev-env.sass";

document.addEventListener("DOMContentLoaded", () => {
  const logContainer = document.getElementById("log-container");
  if (!logContainer) {
    throw new Error("Missing log container");
  }
  const logger = new Logger(logContainer);
  const container = document.getElementById("container");

  if (!container) {
    throw new Error("Missing demo container");
  }

  const path = pathData as L.LatLngTuple[];

  const mapSimple = new MyMap("map-simple", "Simple Usage", container);
  const antPath = new AntPath(path, { reverse: true, hardwareAcceleration: true });
  mapSimple.addLayer(antPath);

  const mapCustom = new MyMap("map-custom", "Custom AntPath", container);
  const customAntPath = new CustomAntPath(path).map(pos => {
    const latLng = L.latLng(pos);
    return L.latLng(latLng.lat + 0.05, latLng.lng);
  });
  customAntPath.setLatLngs(antPath.getLatLngs() as L.LatLng[]);

  mapCustom.addLayer(customAntPath);

  logger.log(antPath.getLatLngs());

  //Changing dynamically the style of the component
  setTimeout(
    () =>
      customAntPath.setStyle({
        reverse: true,
        delay: 1000,
        pulseColor: "#000000",
        color: "blue"
      }),
    5000
  );
});
