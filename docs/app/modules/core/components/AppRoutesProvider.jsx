import React, { Children, cloneElement } from 'react';
import { getRoute } from "../utils/app";

export default ({ appRoutes, children }) => {
  if (React.Children.count(children) !== 1) {
    throw new Error("AppRoutesProvider requires exactly one child.");
  }
  const child = Children.only(children);
  const childWithRoutes = cloneElement(child, { appRoutes, getRoute });

  return (
    <div className="routes-provider" >
      {childWithRoutes}
    </div >
  );
}
