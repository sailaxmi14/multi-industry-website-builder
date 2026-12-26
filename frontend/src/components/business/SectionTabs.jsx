import { LuCheck, LuSparkles } from "react-icons/lu";

import { formSections, LAST_REQUIRED } from "../../data/formSections";

// List of form sections. New websites open them one after another; when
// editing, every section is open.
function SectionTabs({ current, reached, editing, disabled, onOpen }) {
  const { name, optional } = formSections[current];

  return (
    <nav className="form-tabs" aria-label="Form sections">
      <p>
        {optional
          ? "Optional extras"
          : `Section ${current + 1} of ${LAST_REQUIRED + 1}`}
        <strong>{name}</strong>
      </p>

      <ol>
        {formSections.map((section, index) => {
          const isCurrent = index === current;
          const isDone = !editing && !isCurrent && !section.optional &&
            index < reached;

          return (
            <li key={section.key} className={section.optional ? "is-extra" : ""}>
              <button
                type="button"
                className={isCurrent ? "is-current" : isDone ? "is-done" : ""}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={section.name}
                disabled={disabled || index > reached}
                onClick={() => onOpen(index)}
              >
                <span className="flow-dot">
                  {section.optional
                    ? <LuSparkles aria-hidden="true" />
                    : isDone ? <LuCheck aria-hidden="true" /> : index + 1}
                </span>
                <span className="form-tab-name">
                  {section.name}
                  {section.optional && <small>Optional</small>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default SectionTabs;
