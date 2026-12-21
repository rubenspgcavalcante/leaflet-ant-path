import React from "react";
import { Route, Routes } from "react-router-dom";
import AsyncComponent from "./AsyncComponent";

export default ({ appRoutes }) => {
  return (
    <Routes>
      {appRoutes.map(({ id, path, component }) => (
        <Route key={id} path={path} element={<AsyncComponent component={component} />} />
      ))}
    </Routes>
  );
};
