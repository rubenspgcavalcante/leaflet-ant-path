# Leaflet Ant Path
![leaflet-ant-path logo](https://raw.githubusercontent.com/rubenspgcavalcante/leaflet-ant-path/master/assets/ant-path-logo.png)

**[Open the live demo](https://rubenspgcavalcante.github.io/leaflet-ant-path) to
see the animated paths and React Leaflet example.**

[![CI](https://github.com/rubenspgcavalcante/leaflet-ant-path/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/rubenspgcavalcante/leaflet-ant-path/actions/workflows/ci.yml)
[![NPM Downloads](https://img.shields.io/npm/dt/leaflet-ant-path.svg)](https://www.npmjs.com/package/leaflet-ant-path)
[![Codacy Badge](https://app.codacy.com/project/badge/Grade/93330b8ef49b409e86ccf3b4c98dd72f)](https://app.codacy.com/gh/rubenspgcavalcante/leaflet-ant-path/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)
[![leaflet-ant-path npm version](https://img.shields.io/npm/v/leaflet-ant-path)](https://www.npmjs.com/package/leaflet-ant-path)

## *Creates a leaflet polyline with a 'ant-path' animated flux*
[![example of the animation](https://raw.githubusercontent.com/rubenspgcavalcante/leaflet-ant-path/master/assets/ant-path-demo.gif)](https://rubenspgcavalcante.github.io/leaflet-ant-path)

## Installing
Via NPM:
```
 npm install --save leaflet-ant-path 
```

Via Yarn:
```
 yarn add leaflet-ant-path
```

Via Bower:
```
 bower install leaflet-ant-path
```

Or just [download](https://github.com/rubenspgcavalcante/leaflet-ant-path-bower/archive/master.zip) this source code


## Requirements
  - Leaflet 1.x or Leaflet 2.0.0-beta.1 and later, including stable Leaflet 2 releases

## TypeScript
The package includes TypeScript declarations for `AntPath`, the `antPath` factory, and plugin options.
Leaflet 1.x projects also need `@types/leaflet`; Leaflet 2 includes its own types.

```typescript
import { AntPath, antPath } from "leaflet-ant-path";
import type { AntPathOptions } from "leaflet-ant-path";

const options: AntPathOptions = { color: "blue", pulseColor: "white", delay: 400 };
const route = new AntPath(latlngs, options);
const sameRoute = antPath(latlngs, options);
```
    
## Browsers support

This plugin follows Leaflet 2's browser baseline: [Baseline 2022](https://web-platform-dx.github.io/web-features/), as configured in `.browserslistrc`. Internet Explorer is not supported.

## UMD compatible
Can be used with asynchronous module loaders and CommonJS packers

This UMD build is for Leaflet 1 integrations. Leaflet 2 is ESM-only, so use this package's ESM entry (`import` or a bundler's ESM resolution) with Leaflet 2.
    
## Using the plugin
Import the plugin's factory and add the returned layer to a map:

```javascript
import { antPath } from "leaflet-ant-path";

const antPolyline = antPath(latlngs, options);
antPolyline.addTo(map);
```

### Using other vector layers
Pass the vector factory or class in the `use` option. Leaflet 1 uses factories; Leaflet 2 uses classes.
Supported built-in vector types include:
 - [L.curve](https://github.com/elfalem/Leaflet.curve)
 - [L.polygon](https://leafletjs.com/reference-1.3.4.html#polygon)
 - [L.rectangle](https://leafletjs.com/reference-1.3.4.html#rectangle)
 - [L.circle](https://leafletjs.com/reference-1.3.4.html#circle)

The `use` option accepts Leaflet 1 factory functions or Leaflet 2 vector classes. For example, use `L.polygon` with Leaflet 1 and `Polygon` with Leaflet 2:

```javascript
// Leaflet 1
import * as L from "leaflet";
import { antPath } from "leaflet-ant-path";

const antPolygon = antPath(latlngs, { use: L.polygon, fillColor: "red" });
```

```javascript
// Leaflet 2
import { Polygon } from "leaflet";
import { antPath } from "leaflet-ant-path";

const antPolygon = antPath(latlngs, { use: Polygon, fillColor: "red" });
```

With Leaflet 2, import the corresponding class from the vector plugin as well (for example, `Curve` from a compatible Leaflet curve package).

```javascript
// Leaflet 1 with Leaflet.curve
import * as L from "leaflet";
import { antPath } from "leaflet-ant-path";

const antCurve = antPath([
  "M",
  [50.54136296522163, 28.520507812500004],
  
  "C",
  [52.214338608258224, 28.564453125000004],
  [48.45835188280866, 33.57421875000001],
  [50.680797145321655, 33.83789062500001],
  
  "V",
  [48.40003249610685],
  
  "L",
  [47.45839225859763, 31.201171875],
  [48.40003249610685, 28.564453125000004],
  
  "Z"
  ],
  {use: L.curve, color: "red", fill: true })
```

### Importing
Use named imports with ESM (recommended for Leaflet 2):
```javascript
import { AntPath, antPath } from "leaflet-ant-path";

const antPolyline = new AntPath(latlngs, options);
const anotherAntPolyline = antPath(latlngs, options);
```

Leaflet 1 users can also load the UMD build with AMD:
```javascript
require(['leaflet-ant-path'], function(AntPathModule) {
    // Use the constructor ...
    let antPolyline = new AntPathModule.AntPath(latlngs, options);
    
    // ... or use the factory
    antPolyline = AntPathModule.antPath(latlngs, options);
    
    antPolyline.addTo(map);
});
```

Leaflet 1 users can also use CommonJS:
```javascript
    const { AntPath, antPath } = require('leaflet-ant-path');
```

### Parameters
The AntPath extends from the [FeatureGroup](http://leafletjs.com/reference.html#featuregroup) and implements the [Path](http://leafletjs.com/reference.html#path) interface.
Initialise with the same options of a common [Polyline]((http://leafletjs.com/reference.html#polyline)), with some extra options, like the flux color.  

| name                        | type                                      | example                               | description                                                                                                                                              |
| --------------------------- | ----------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| latlngs                     | L.LatLng[] **or** Array\[number, number\] | \[ \[0, 10\], \[-20, 0\], ... \]      | A path (depends on vector used, default as in [polyline constructor](http://leafletjs.com/reference.html#polyline) )                                     |
| options                     | Object                                    | {color: 'red', weight: 5, ...}        | Same as the vector choosen (default to [polyline](http://leafletjs.com/reference.html#polyline-options) ) plus the **extra** options bellow              |
| options.use                 | Vector layer factory/class                | Vector to use (default to polyline)   | The vector to enhance with the ant-path animation ([see supported vectors](#using-other-vector-layers)); Leaflet 2 uses layer classes such as `Polyline` |
| options.paused              | boolean                                   | true/false                            | Starts with the animation paused (default: false)                                                                                                        |
| options.reverse             | boolean                                   | true/false                            | Defines if the flow follows or not the path order                                                                                                        |
| options.hardwareAcceleration | boolean                                  | true/false                            | Makes the animation run with hardware acceleration (default: false)                                                                                      |
| options.pulseColor          | string                                    | #FF00FF                               | Adds a color to the dashed flux (default: 'white')                                                                                                       |
| options.delay               | number                                    | 120                                   | Add a delay to the animation flux (default: 400)                                                                                                         |
| options.dashArray           | [number, number] **or** string            | [15, 30]                              | The size of the animated dashes (default: "10, 20"). See also [the pattern](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/stroke-dasharray) |

---

### Methods
| name          | returns                       | description                 |
| ------------- | ----------------------------- | --------------------------- |
| pause()       | boolean                       | Stops the animation         |
| resume()      | booelan                       | Resume the animation        |
| reverse()     | **this** instance             | Reverses the animation flow |
| map(callback) | new AntPath or extended class | Iterates over the latlngs   |

Also have the same as the L.Polyline API and with the same behaviour. [See it here.](http://leafletjs.com/reference.html#polyline)

---

## Extras!
### ES6/ES2015 features
Thinking in the new features of JavaScript, and its new way of programing,
AntPath has some nicely features to work with ES6.

#### spreadable
When spread the path, you will receive it lat/lngs array;
```javascript
    //...
    const antPathLayer = new AntPath(path, options);
    const anotherAntPath = new AntPath(path2, options);
    
    const latLngs = [...antPathLayer, ...anotherAntPath];
```

#### iterable
Use a **for ... of ...** to iterate over the path coordinates
```javascript
for(let latLng of antPath) {
    // do something with it latLngs ...
}
```

#### extensible
You can create you custom 'class' based on the AntPath:
```javascript
class CustomAntPath extends AntPath {
    //...
}
```

#### map method
AntPath has a map method as the Array, returning a new instance of AntPath
 *(or the child class which extends it, because of its Functor property)*:
```javascript
//New path with translated path
const newAnthPath = myAntPath.map(pos => latLng(pos.lat + 1, pos.lng + 1));
```

### Browser targets and polyfills
The generated bundles target the same Baseline 2022 browser set as Leaflet 2. They do not include polyfills; applications targeting older browsers must provide their own polyfills and transpilation.

## Contributing
Find any bug? Open a [issue](https://github.com/rubenspgcavalcante/leaflet-ant-path/issues) or make a PR!  
Also, see the guide on [how to contribute](https://github.com/rubenspgcavalcante/leaflet-ant-path/wiki/How-To-Contribute).

## License
This project is under the [MIT LICENSE](http://opensource.org/licenses/MIT)
