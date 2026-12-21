import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { connect, Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import store from "./store";
import "bulma/css/bulma.css";
import "font-awesome/css/font-awesome.css";
import "leaflet/styles.css";
import "rc-slider/assets/index.css";
import "./style/app.css";

import Header from "./modules/ui/components/containers/Header";
import Footer from "./modules/ui/components/stateless/Footer";
import Loader from "./modules/ui/components/containers/Loader";
import { AppRoutes } from "./modules/core/index";
import { loadRepoInfo } from "./modules/core/actions/github";
import { setupRoutes } from "./modules/core/actions/routes";

/* global document */

store.dispatch(loadRepoInfo());
store.dispatch(setupRoutes());

const mapStateToProps = ({ appRoutes }) => ({ appRoutes });

const App = connect(mapStateToProps)(({ appRoutes }) => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <div id="react-app">
      <Header />
      <Loader />
      <div className="app-content">
        <AppRoutes appRoutes={appRoutes} />
      </div>
      <Footer />
    </div>
  </BrowserRouter>
));

const rootElement = document.getElementById("app");

if (!rootElement) {
  throw new Error("The app root element is missing.");
}

createRoot(rootElement).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
