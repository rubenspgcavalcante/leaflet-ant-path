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
      .then((LoadedComponent) => {
        if (mounted) setComponent(() => LoadedComponent);
      })
      .catch((loadError) => {
        console.error(`Failed to load the ${component} app section.`, loadError);
        if (mounted) setError(loadError);
      })
      .finally(() => dispatch(loading(false)));

    return () => {
      mounted = false;
    };
  }, [component, dispatch]);

  if (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);

    return (
      <div role="alert">
        <p>This section could not be loaded.</p>
        {import.meta.env.DEV ? <pre>{errorMessage}</pre> : null}
      </div>
    );
  }
  return Component ? <Component /> : null;
}
