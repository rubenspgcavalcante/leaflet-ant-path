import React from 'react';
import { object, string } from 'prop-types';
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import darcula from 'react-syntax-highlighter/dist/esm/styles/hljs/darcula.js';
import js from 'react-syntax-highlighter/dist/esm/languages/hljs/javascript.js';
import html from 'react-syntax-highlighter/dist/esm/languages/hljs/htmlbars.js';
import shell from 'react-syntax-highlighter/dist/esm/languages/hljs/shell.js';
import snippets from 'utils/code-snippets';

SyntaxHighlighter.registerLanguage('javascript', js);
SyntaxHighlighter.registerLanguage('htmlbars', html);
SyntaxHighlighter.registerLanguage('shell', shell);

const CodeSnippet = ({ id, params, language = "javascript" }) => (
  <SyntaxHighlighter language={language} style={darcula}>{snippets.get(id)?.(params) ?? ""}</SyntaxHighlighter>
);

CodeSnippet.propTypes = {
  id: string.isRequired,
  params: object,
  language: string
};

export default CodeSnippet;
