import React, { PureComponent } from "react";
import { array } from "prop-types";
import { NavLink } from "react-router-dom";

export default class Nav extends PureComponent {
  static propTypes = { appRoutes: array };

  constructor(props) {
    super(props);
    this.state = { open: false };
  }

  render() {
    const { open } = this.state;
    const { appRoutes } = this.props;

    return (
      <>
        <button
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="nav-toggle"
          onClick={() => this.setState({ open: !open })}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <nav aria-label="Main navigation" className={`site-nav__links${open ? " is-open" : ""}`}>
          {appRoutes.map(({ path, label }) => (
            <NavLink
              end={label === "Home"}
              key={path}
              onClick={() => this.setState({ open: false })}
              to={path}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </>
    );
  }
}
