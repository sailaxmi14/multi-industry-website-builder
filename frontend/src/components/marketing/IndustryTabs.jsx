import { useRef } from "react";

import examples from "./examples";

// Tabs for the four example businesses. Arrow keys move between them.
//   names: show the business name instead of the industry
//   panel: id of the part of the page that the tabs change
function IndustryTabs({ value, onChange, panel, names = false, className = "" }) {
  const list = useRef(null);

  const handleKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

    if (!step) return;

    event.preventDefault();

    const index = examples.findIndex(({ key }) => key === value);
    const next = (index + step + examples.length) % examples.length;

    onChange(examples[next].key);
    list.current.children[next].focus();
  };

  return (
    <div
      ref={list}
      className={`industry-tabs ${className}`}
      role="tablist"
      aria-label="Example businesses"
      onKeyDown={handleKeyDown}
    >
      {examples.map((example) => (
        <button
          key={example.key}
          type="button"
          role="tab"
          aria-selected={example.key === value}
          aria-controls={panel}
          tabIndex={example.key === value ? 0 : -1}
          onClick={() => onChange(example.key)}
          onPointerEnter={() => {
            // Start loading the large picture before the tab is chosen
            new Image().src = example.theme.bannerImageUrl;
          }}
        >
          <img src={example.logo} alt="" width="20" height="20" />
          <span>{names ? example.name : example.label}</span>
        </button>
      ))}
    </div>
  );
}

export default IndustryTabs;
