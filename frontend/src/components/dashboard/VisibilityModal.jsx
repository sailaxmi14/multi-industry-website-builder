import { useState } from "react";
import { LuCirclePause, LuPower } from "react-icons/lu";
import { toast } from "react-toastify";

import { setWebsiteVisibility } from "../../services/dashboardService";
import Modal from "../ui/Modal";

// Takes a paid website offline for a while, or brings it back
function VisibilityModal({ website, onClose }) {
  const [saving, setSaving] = useState(false);
  const goingLive = !website.isPublished;

  const save = async (close) => {
    setSaving(true);

    try {
      await setWebsiteVisibility(website.id, goingLive);
      toast.success(goingLive
        ? `${website.companyName} is live again.`
        : `${website.companyName} is offline now.`);
      setSaving(false);
      close();
    } catch (error) {
      toast.error(error.message);
      setSaving(false);
    }
  };

  return (
    <Modal
      icon={goingLive
        ? <LuPower aria-hidden="true" />
        : <LuCirclePause aria-hidden="true" />}
      tone={goingLive ? "is-good" : "is-amber"}
      title={goingLive
        ? `Bring ${website.companyName} online?`
        : `Take ${website.companyName} offline?`}
      text={goingLive
        ? "The same link starts working again at once. No new payment is needed."
        : "Visitors see a short “not available” page until you bring it back. Your link and details are kept."}
      locked={saving}
      onClose={onClose}
      actions={(close) => (
        <>
          <button
            type="button"
            className="btn btn-outline-primary"
            disabled={saving}
            onClick={close}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={saving}
            onClick={() => save(close)}
          >
            {saving ? "Saving…" : goingLive ? "Bring Online" : "Take Offline"}
          </button>
        </>
      )}
    />
  );
}

export default VisibilityModal;
