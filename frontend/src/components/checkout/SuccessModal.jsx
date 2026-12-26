import { LuCheck, LuExternalLink } from "react-icons/lu";

import { formatPrice, siteUrl } from "../../utils/format";
import { LiveLink, QrCard, ShareButtons } from "../dashboard/ShareModal";
import Modal from "../ui/Modal";
import Confetti from "./Confetti";

// The moment the website goes live: link, QR code and sharing in one place
function SuccessModal({ website, payment, onClose }) {
  return (
    <Modal
      size="medium"
      className="success-window"
      label="Payment successful and website published"
      onClose={onClose}
      actions={(close) => (
        <>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={close}
          >
            Close
          </button>
          <a
            href={siteUrl(website.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <LuExternalLink aria-hidden="true" /> View Website
          </a>
        </>
      )}
    >
      <div className="modal-body">
        <Confetti />

        <header className="success-head">
          <span><LuCheck aria-hidden="true" /></span>
          <h2>Payment successful</h2>
          <p>
            Website published successfully. {website.companyName} is live
            and ready to visit.
          </p>
        </header>

        <LiveLink website={website} />

        <div className="share-layout">
          <QrCard website={website} />
          <div>
            <h3>Tell your customers</h3>
            <ShareButtons website={website} />

            <dl className="detail-list">
              <div><dt>Template</dt><dd>{website.selectedPlan}</dd></div>
              {payment && (
                <>
                  <div>
                    <dt>Paid (test)</dt>
                    <dd>{formatPrice(payment.amount)}</dd>
                  </div>
                  <div>
                    <dt>Transaction no.</dt>
                    <dd className="is-code">{payment.transactionId}</dd>
                  </div>
                </>
              )}
            </dl>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default SuccessModal;
