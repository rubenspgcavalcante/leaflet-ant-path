import React from 'react';
import DocSection from './DocSection';
import CodeSnippet from 'modules/ui/components/stateless/CodeSnippet';

export default ({ id, title }) => (
  <DocSection id={id} title={title} >
    <p >If you're using <b >ES6</b >, you can enjoy some extra features of Leaflet AntPath </p >
    <hr />
    <p ><b >Spread operator</b ></p >
    <div className="highlight" >
      <CodeSnippet id="spread" />
    </div >
    <p ><b >The AntPath object is also iterable</b ></p >
    <div className="highlight" >
      <CodeSnippet id="iterate" />
    </div >
    <p ><b >You can also extend the AntPath class</b ></p >
    <div className="highlight" >
      <CodeSnippet id="extend" />
    </div >
    <p ><b >Or use the "map" method, simmilar to the <a
      href="https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/Array/map" target="blank" >
      Array.map <span className="icon is-small" ><i className="fa fa-external-link" /></span ></a ></b ></p >
    <div className="highlight" >
      <CodeSnippet id="functor" />
    </div >
  </DocSection >
);
