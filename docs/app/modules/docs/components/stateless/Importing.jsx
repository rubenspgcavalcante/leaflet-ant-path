import React from 'react';
import DocSection from './DocSection';
import CodeSnippet from 'modules/ui/components/stateless/CodeSnippet';

export default ({ title, id }) => (
  <DocSection id={id} title={title} >
    <p >Use named ES module imports with Leaflet 2:</p >
    <div className="highlight" >
      <CodeSnippet id="withConstructor" />
    </div >
    <p >The package also exports a factory function:</p >
    <div className="highlight" >
      <CodeSnippet id="withFactory" />
    </div >

    <hr />

    <p >Import either API from the package:</p >
    <div className="highlight" >
      <CodeSnippet id="importing" />
    </div >
    <p>Leaflet 2 is ESM-only. Leaflet 1 integrations may also use the package's UMD build.</p>
  </DocSection >
);
