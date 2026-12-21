export const withOptions = () =>
  `const options = { use: Polyline, delay: 400, dashArray: [10, 20], weight: 5, opacity: 0.9, color: "#287A10CC", pulseColor: "#FFFFFF" };
const path = antPath(latlngs, options);
path.addTo(map);`;
