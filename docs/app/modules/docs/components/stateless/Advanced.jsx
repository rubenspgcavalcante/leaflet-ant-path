import React from "react";
import DocSection from "./DocSection";
import CodeBlock from "./CodeBlock";

export default ({ id, title }) => (
  <DocSection id={id} title={title}>
    <p>
      If you're using <b>ES6</b>, you can enjoy some extra features of Leaflet AntPath{" "}
    </p>
    <hr />
    <p>
      <b>Spread operator</b>
    </p>
    <CodeBlock id="spread" />
    <p>
      <b>The AntPath object is also iterable</b>
    </p>
    <CodeBlock id="iterate" />
    <p>
      <b>You can also extend the AntPath class</b>
    </p>
    <CodeBlock id="extend" />
    <p>
      <b>
        Or use the "map" method, simmilar to the{" "}
        <a
          href="https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/Array/map"
          target="blank"
        >
          Array.map{" "}
          <span className="icon is-small">
            <i className="fa fa-external-link" />
          </span>
        </a>
      </b>
    </p>
    <CodeBlock id="functor" />
  </DocSection>
);
