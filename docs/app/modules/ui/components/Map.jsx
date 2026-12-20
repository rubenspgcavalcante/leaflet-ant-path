import { MapContainer, TileLayer } from "react-leaflet";
import { LatLngBounds } from "leaflet";

export default function Map({ children, latLngBounds }) {
  return (
    <MapContainer bounds={new LatLngBounds(latLngBounds)} zoom={13}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {children}
    </MapContainer>
  );
}
