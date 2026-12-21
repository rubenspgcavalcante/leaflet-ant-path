import React from "react";

export default ({ children }) => (
  <small>
    <span className="icon is-small">
      <i className="fa fa-info-circle" />
    </span>
    <i>{children}</i>
  </small>
);
