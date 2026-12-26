import { LuUndo2 } from "react-icons/lu";

import Modal from "../ui/Modal";

function DiscardModal({ isNew, onDiscard, onClose }) {
  return (
    <Modal
      icon={<LuUndo2 aria-hidden="true" />}
      tone="is-amber"
      title={isNew ? "Clear the form?" : "Discard your changes?"}
      text={isNew
        ? "Everything you typed here is removed and you start with an empty form."
        : "The form goes back to the details that were saved last. Your website does not change."}
      onClose={onClose}
      actions={(close) => (
        <>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={close}
          >
            Keep Editing
          </button>
          <button type="button" className="btn btn-danger" onClick={onDiscard}>
            {isNew ? "Clear the Form" : "Discard Changes"}
          </button>
        </>
      )}
    />
  );
}

export default DiscardModal;
