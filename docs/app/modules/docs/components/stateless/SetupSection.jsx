import DocSection from './DocSection';
import CodeBlock from './CodeBlock';

export default function SetupSection({ id, title, variant }) {
  return (
    <DocSection id={id} title={title}>
      {variant === 'installing' ? (
        <>
          <p>
            Install Leaflet 2 and React Leaflet with npm, then add Leaflet Ant Path:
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
