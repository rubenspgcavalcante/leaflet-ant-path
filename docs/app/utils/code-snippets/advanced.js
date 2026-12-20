export const spread = () =>
  `const antPathLayer = new AntPath(path, options);
const anotherAntPath = new AntPath(path2, options);

const latLngs = [...antPathLayer, ...anotherAntPath];`;

export const iterate = () =>
  `for(let latLng of antPath) {
  // do something with it latLngs ...
}`;

export const extend = () =>
  `class CustomAntPath extends AntPath {
    //...
}`;

export const functor = () =>
  `// New path with translated coordinates
const newAntPath = myAntPath.map(pos => ({ lat: pos.lat + 1, lng: pos.lng + 1 }));`;
