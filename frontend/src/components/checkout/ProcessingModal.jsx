import { useEffect, useState } from "react";
import { LuCheck, LuLoaderCircle, LuLock } from "react-icons/lu";

import Modal from "../ui/Modal";

const STAGE_TIME = 600;

const texts = {
  simulated: {
    title: "Publishing",
    stages: [
      "Checking your order",
      "Processing the test payment",
      "Publishing your website"
    ]
  },
  opening: {
    title: "Paying for",
    stages: ["Checking your order", "Opening Stripe’s test page"]
  },
  confirming: {
    title: "Publishing",
    stages: [
      "Back from Stripe",
      "Checking your payment",
      "Publishing your website"
    ]
  }
};

// Progress while the server works. The last stage keeps turning until the
// server has really answered.
function ProcessingModal({ step, companyName }) {
  const { title, stages } = texts[step];
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setStage((now) => Math.min(now + 1, stages.length - 1)),
      STAGE_TIME
    );

    return () => clearInterval(timer);
  }, [stages]);

  return (
    <Modal label="Processing payment" size="small" locked>
      <div className="processing" role="status">
        <span className="processing-ring" aria-hidden="true">
          <LuLock />
        </span>
        <h2>{title} {companyName}</h2>
        <p>This takes a few seconds. Please keep this window open.</p>

        <ol>
          {stages.map((text, index) => (
            <li
              key={text}
              className={
                index < stage ? "is-done" : index === stage ? "is-now" : ""
              }
            >
              <i>
                {index < stage
                  ? <LuCheck aria-hidden="true" />
                  : <LuLoaderCircle aria-hidden="true" />}
              </i>
              {text}{index === stage && "…"}
            </li>
          ))}
        </ol>
      </div>
    </Modal>
  );
}

export default ProcessingModal;
