import React from 'react';
import DocSection from './DocSection';
import CodeBlock from './CodeBlock';

export default ({ title, id }) => (
  <DocSection id={id} title={title} >
    <p >Use named ES module imports with Leaflet 2:</p >
    <CodeBlock id="withConstructor" />
    <p >The package also exports a factory function:</p >
    <CodeBlock id="withFactory" />

    <hr />

    <p >Import either API from the package:</p >
    <CodeBlock id="importing" />
    <p>Leaflet 2 is ESM-only. Leaflet 1 integrations may also use the package's UMD build.</p>
  </DocSection >
);
