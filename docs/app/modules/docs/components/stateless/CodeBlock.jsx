import CodeSnippet from "modules/ui/components/stateless/CodeSnippet";

export default function CodeBlock({ id, language, children }) {
  return (
    <div className="highlight">
      <CodeSnippet id={id} language={language} />
      {children}
    </div>
  );
}
