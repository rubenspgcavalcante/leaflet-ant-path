import { LOAD_ROUTE, ROUTE_LOADED, LOAD_VECTOR, VECTOR_LOADED } from "./index";

import { concat, from, of } from "rxjs";
import { catchError, filter, map, mergeMap } from "rxjs/operators";
import routeDecoder from "../../../utils/routeDecoder";
import { loading } from "./loading";

const vectorLoaders = new Map(
  Object.entries(import.meta.glob("../../../utils/simple-vectors/*.json")),
);
const routeLoaders = new Map(Object.entries(import.meta.glob("../../../utils/paths/*.json")));

const loadJson = (loaders, directory, name) => {
  const path = `../../../utils/${directory}/${name}.json`;
  const loader = loaders.get(path);
  return loader ? loader() : Promise.reject(new Error(`Unknown demo data: ${name}`));
};

export const loadRoute = (routeName) => ({
  type: LOAD_ROUTE,
  payload: routeName,
});

export const routeLoaded = (name, path) => ({
  type: ROUTE_LOADED,
  payload: { name, path },
});

export const loadVector = (vectorName) => ({
  type: LOAD_VECTOR,
  payload: vectorName,
});
export const vectorLoaded = (name, latLngs) => ({
  type: VECTOR_LOADED,
  payload: { name, latLngs },
});

export const loadVectorEpic = (action$) =>
  action$.pipe(
    filter((ac) => ac.type === LOAD_VECTOR),
    map((action) => action.payload),
    mergeMap((name) =>
      concat(
        of(loading(true)),
        from(loadJson(vectorLoaders, "simple-vectors", name)).pipe(
          mergeMap((mod) => of(vectorLoaded(name, mod.default), loading(false))),
          catchError(() => of(loading(false))),
        ),
      ),
    ),
  );

export const loadRouteEpic = (action$) =>
  action$.pipe(
    filter((ac) => ac.type === LOAD_ROUTE),
    map((action) => action.payload),
    mergeMap((name) =>
      concat(
        of(loading(true)),
        from(loadJson(routeLoaders, "paths", name)).pipe(
          mergeMap((path) => of(routeLoaded(name, routeDecoder(path.default)), loading(false))),
          catchError(() => of(loading(false))),
        ),
      ),
    ),
  );
