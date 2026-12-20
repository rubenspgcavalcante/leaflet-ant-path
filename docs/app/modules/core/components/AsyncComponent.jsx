import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { loading } from "../actions/loading";
import { componentLoader } from "../utils/routeDefinitions";

export default function AsyncComponent({ component }) {
  const dispatch = useDispatch();
  const [Component, setComponent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    dispatch(loading(true));

    const loadComponent = componentLoader.get(component);
    if (!loadComponent) {
      setError(new Error(`Unknown app section: ${component}`));
      dispatch(loading(false));
      return () => {
        mounted = false;
      };
    }

    loadComponent()
      .then(LoadedComponent => {
        if (mounted) setComponent(() => LoadedComponent);
      })
      .catch(loadError => {
        if (mounted) setError(loadError);
      })
      .finally(() => dispatch(loading(false)));

    return () => {
      mounted = false;
    };
  }, [component, dispatch]);

  if (error) return <p role="alert">This section could not be loaded.</p>;
  return Component ? <Component /> : null;
}
