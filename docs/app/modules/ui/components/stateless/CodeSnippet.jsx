import React from "react";
import { object, string } from "prop-types";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import darcula from "react-syntax-highlighter/dist/esm/styles/prism/darcula.js";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript.js";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript.js";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx.js";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx.js";
import html from "react-syntax-highlighter/dist/esm/languages/prism/markup.js";
import shell from "react-syntax-highlighter/dist/esm/languages/prism/bash.js";
import snippets from "utils/code-snippets";

SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("htmlbars", html);
SyntaxHighlighter.registerLanguage("shell", shell);

const CodeSnippet = ({ id, params, language = "javascript" }) => {
  const code = snippets.get(id)?.(params, language) ?? "";
  return (
    <SyntaxHighlighter language={language} style={darcula}>
      {code}
    </SyntaxHighlighter>
  );
};

CodeSnippet.propTypes = {
  id: string.isRequired,
  params: object,
  language: string,
};

export default CodeSnippet;
