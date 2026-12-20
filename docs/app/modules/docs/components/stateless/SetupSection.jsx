import DocSection from './DocSection';
import CodeBlock from './CodeBlock';

export default function SetupSection({ id, title, variant }) {
  if (variant === 'react') {
    return (
      <DocSection id={id} title={title}>
        <p>Install the React Leaflet adapter alongside Leaflet Ant Path:</p>
        <CodeBlock id="reactInstalling" language="shell" />
        <p>Render the adapter inside a React Leaflet map container:</p>
        <CodeBlock id="reactUsing" language="jsx" />
        <p>
          The adapter supports React Leaflet 5 with Leaflet 1.9, and React Leaflet 6 with Leaflet 2.
          The underlying package provides the Leaflet layer and animation options.
        </p>
      </DocSection>
    );
  }

  return (
    <DocSection id={id} title={title}>
      {variant === 'installing' ? (
        <>
          <p>
            Install Leaflet 2 and Leaflet Ant Path with npm. React users can add the adapter shown below:
          </p>
          <CodeBlock id="installing" language="shell" />
        </>
      ) : (
        <>
          <p>Use named ES module imports with Leaflet 2:</p>
          <CodeBlock id="withConstructor" />
          <p>The package also exports a factory function:</p>
          <CodeBlock id="withFactory" />
          <hr />
          <p>Import either API from the package:</p>
          <CodeBlock id="importing" />
          <p>
            Leaflet 2 is ESM-only. Leaflet 1 integrations may also use the package's
            UMD build.
          </p>
        </>
      )}
    </DocSection>
  );
}
