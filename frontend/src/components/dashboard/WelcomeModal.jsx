import { useState } from "react";
import { LuArrowRight } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

import exampleSites from "../../data/exampleSites";
import industryThemes from "../../data/industryThemes";
import { buildTheme } from "../../utils/theme";
import TemplateThumbnail from "../templates/TemplateThumbnail";
import Modal from "../ui/Modal";

const storageKey = (userId) => `welcomed:${userId}`;

const wasWelcomed = (userId) => {
  try {
    return Boolean(localStorage.getItem(storageKey(userId)));
  } catch {
    return true;
  }
};

// First visit of a new client: choose the business type and start
function WelcomeModal({ user }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(() => !wasWelcomed(user.id));
  const [chosen, setChosen] = useState("");

  if (!open) return null;

  const finish = () => {
    localStorage.setItem(storageKey(user.id), "1");
    setOpen(false);
  };

  const start = () => {
    finish();
    navigate(`/business-form?industry=${exampleSites[chosen].key}`);
  };

  return (
    <Modal
      size="large"
      className="welcome"
      title={`Welcome${user.name ? `, ${user.name.split(" ")[0]}` : ""}`}
      text="What kind of business is the website for? Every template follows your choice."
      onClose={finish}
      actions={(close) => (
        <>
          <button type="button" className="btn btn-quiet" onClick={close}>
            Look Around First
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!chosen}
            onClick={start}
          >
            Start My Website <LuArrowRight aria-hidden="true" />
          </button>
        </>
      )}
    >
      <div className="welcome-choices" role="radiogroup" aria-label="Business type">
        {Object.values(industryThemes).map(({ name, label }) => (
          <div key={name} className="welcome-choice">
            <TemplateThumbnail
              planName="Premium"
              business={exampleSites[name].business}
              theme={buildTheme(name)}
            />
            <label>
              <input
                type="radio"
                name="business-type"
                value={name}
                checked={chosen === name}
                onChange={() => setChosen(name)}
              />
              {label}
            </label>
          </div>
        ))}
      </div>
    </Modal>
  );
}

export default WelcomeModal;
