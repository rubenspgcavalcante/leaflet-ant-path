import React from 'react';
import CodeSnippet from 'modules/ui/components/stateless/CodeSnippet';

export default ({ options }) => (
  <div >
    <div className="tabs is-centered is-boxed">
      <ul><li className="is-active"><span className="tag is-info">Leaflet 2 ESM</span></li></ul>
    </div>
    <div className="highlight">
      <CodeSnippet id="es6" params={{ ...options, use: options.use }} />
    </div >
  </div >
);
