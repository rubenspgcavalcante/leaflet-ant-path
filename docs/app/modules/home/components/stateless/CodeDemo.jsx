import React, { useState } from 'react';
import CodeSnippet from 'modules/ui/components/stateless/CodeSnippet';

export default function CodeDemo({ options }) {
  const [activeTab, setActiveTab] = useState('esm');
  const tabs = [
    { id: 'esm', label: 'Leaflet 2 ESM', snippet: 'es6' },
    { id: 'react', label: 'React Leaflet', snippet: 'reactExample' }
  ];
  const activeSnippet = tabs.find(tab => tab.id === activeTab)?.snippet ?? 'es6';
  const activateTab = index => {
    const nextTab = tabs[(index + tabs.length) % tabs.length];
    setActiveTab(nextTab.id);
    document.getElementById(`usage-example-tab-${nextTab.id}`)?.focus();
  };

  return (
    <div>
      <div className="tabs is-centered is-boxed" role="tablist" aria-label="Usage example">
        <ul>
          {tabs.map(tab => (
            <li className={activeTab === tab.id ? 'is-active' : ''} key={tab.id}>
              <a
                aria-controls="usage-example-panel"
                aria-selected={activeTab === tab.id}
                href="#usage-example-panel"
                id={`usage-example-tab-${tab.id}`}
                onClick={event => {
                  event.preventDefault();
                  setActiveTab(tab.id);
                }}
                onKeyDown={event => {
                  if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    activateTab(tabs.findIndex(item => item.id === tab.id) + 1);
                  } else if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    activateTab(tabs.findIndex(item => item.id === tab.id) - 1);
                  }
                }}
                role="tab"
                tabIndex={activeTab === tab.id ? 0 : -1}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-labelledby={`usage-example-tab-${activeTab}`}
        className="highlight"
        id="usage-example-panel"
        role="tabpanel"
      >
        <CodeSnippet id={activeSnippet} params={options} />
      </div>
    </div>
  );
}
