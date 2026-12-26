import { useState } from "react";
import { LuTrash2 } from "react-icons/lu";
import { toast } from "react-toastify";

import { deleteWebsite } from "../../services/dashboardService";
import { siteAddress } from "../../utils/format";
import Modal from "../ui/Modal";

const same = (first, second) =>
  first.trim().toLowerCase() === second.trim().toLowerCase();

// A paid website asks for its name first, because it cannot be brought back
function DeleteModal({ website, onClose, onDeleted }) {
  const [deleting, setDeleting] = useState(false);
  const [typed, setTyped] = useState("");
  const confirmed = !website.isPaid || same(typed, website.companyName);

  const remove = async (event) => {
    event.preventDefault();
    if (!confirmed || deleting) return;

    setDeleting(true);

    try {
      await deleteWebsite(website.id);
      toast.success(`${website.companyName} was deleted.`);
      onDeleted(website.id);
    } catch (error) {
      toast.error(error.message);
      setDeleting(false);
    }
  };

  return (
    <Modal
      icon={<LuTrash2 aria-hidden="true" />}
      tone="is-danger"
      title={`Delete ${website.companyName}?`}
      text="This cannot be undone."
      locked={deleting}
      onClose={onClose}
      actions={(close) => (
        <>
          <button
            type="button"
            className="btn btn-outline-primary"
            disabled={deleting}
            onClick={close}
          >
            Keep Website
          </button>
          <button
            type="submit"
            form="delete-website"
            className="btn btn-danger"
            disabled={deleting || !confirmed}
          >
            {deleting ? "Deleting…" : "Delete Website"}
          </button>
        </>
      )}
    >
      <form id="delete-website" onSubmit={remove}>
        <ul className="loss-list">
          {website.slug && (
            <li><strong>{siteAddress(website.slug)}</strong> stops working</li>
          )}
          <li>All business details are removed</li>
          {website.isPaid && (
            <li>Publishing this business again needs a new payment</li>
          )}
        </ul>

        {website.isPaid && (
          <label className="field">
            <span className="field-label">
              Type <b>{website.companyName}</b> to confirm
            </span>
            <input
              type="text"
              className="form-control"
              autoComplete="off"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
            />
          </label>
        )}
      </form>
    </Modal>
  );
}

export default DeleteModal;
