import React from 'react';
import DocSection from './DocSection';
import CodeSnippet from 'modules/ui/components/stateless/CodeSnippet';

export default ({ title, id }) => (
  <DocSection id={id} title={title} >
    <p >
      Install Leaflet 2 and React Leaflet with npm, then add Leaflet Ant Path:
    </p >
    <div className="highlight" >
      <CodeSnippet id="installing" language="shell" />
    </div >
  </DocSection >
);
