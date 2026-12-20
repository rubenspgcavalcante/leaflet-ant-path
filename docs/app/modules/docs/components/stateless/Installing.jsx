import React from 'react';
import DocSection from './DocSection';
import CodeBlock from './CodeBlock';

export default ({ title, id }) => (
  <DocSection id={id} title={title} >
    <p >
      Install Leaflet 2 and React Leaflet with npm, then add Leaflet Ant Path:
    </p >
    <CodeBlock id="installing" language="shell" />
  </DocSection >
);
