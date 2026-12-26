import { LuCheck } from "react-icons/lu";

const steps = ["Business Details", "Template", "Payment", "Live Link"];

// done = how many of the four steps are complete
function FlowSteps({ done }) {
  return (
    <ol className="flow" aria-label={`${done} of ${steps.length} steps complete`}>
      {steps.map((step, index) => {
        const state =
          index < done ? "is-done" : index === done ? "is-current" : "";

        return (
          <li
            key={step}
            className={state}
            aria-current={index === done ? "step" : undefined}
          >
            <span className="flow-dot">
              {index < done ? <LuCheck aria-hidden="true" /> : index + 1}
            </span>
            {step}
          </li>
        );
      })}
    </ol>
  );
}

export default FlowSteps;
