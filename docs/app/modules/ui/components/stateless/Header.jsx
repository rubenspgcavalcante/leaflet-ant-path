import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AppRoutesProvider } from "modules/core/index";
import Nav from "../Nav";
import antPathLogo from "../../../../../../assets/ant-path-logo.png";

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem("ant-path-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const HeaderContent = ({ repository, appRoutes, getRoute, theme, onThemeToggle }) => (
  <div className="site-nav__inner">
    <Link
      className="site-brand"
      to={getRoute(appRoutes, "home").path}
      aria-label="Leaflet Ant Path home"
    >
      <img src={antPathLogo} alt="Leaflet Ant Path" />
    </Link>
    <AppRoutesProvider>
      <Nav />
    </AppRoutesProvider>
    <div className="site-nav__tools">
      <button
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        className="theme-toggle"
        onClick={onThemeToggle}
        title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        type="button"
      >
        <span aria-hidden="true" className={`theme-toggle__icon is-${theme}`} />
        <span>{theme === "light" ? "Dark field" : "Light field"}</span>
      </button>
      <a
        className="repo-link"
        href={repository.html_url || "https://github.com/rubenspgcavalcante/leaflet-ant-path"}
        rel="noreferrer"
        target="_blank"
      >
        <i aria-hidden="true" className="fa fa-github" /> <span>GitHub</span>
      </a>
    </div>
  </div>
);

export default function Header({ repository }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#101914" : "#e9ede5");
    window.localStorage.setItem("ant-path-theme", theme);
  }, [theme]);

  return (
    <header className="site-header">
      <AppRoutesProvider>
        <HeaderContent
          onThemeToggle={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
          repository={repository}
          theme={theme}
        />
      </AppRoutesProvider>
    </header>
  );
}
