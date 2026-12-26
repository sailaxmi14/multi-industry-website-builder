import { useRef } from "react";
import { LuCopy, LuPrinter, LuReceipt } from "react-icons/lu";

import { useAuth } from "../../context/AuthContext";
import { copyText, formatDateTime, formatPrice } from "../../utils/format";
import { printReceipt } from "../../utils/printReceipt";
import Modal from "../ui/Modal";

function ReceiptModal({ payment, onClose }) {
  const { user } = useAuth();
  const paper = useRef(null);
  const name = payment.companyName || "Deleted website";

  return (
    <Modal
      size="medium"
      icon={<LuReceipt aria-hidden="true" />}
      title="Payment receipt"
      text={`${payment.planName} template for ${name}`}
      onClose={onClose}
      actions={
        <>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() =>
              copyText(payment.transactionId, "Transaction number copied.")}
          >
            <LuCopy aria-hidden="true" /> Copy Transaction No.
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              printReceipt(paper.current, `Receipt - ${name}`)}
          >
            <LuPrinter aria-hidden="true" /> Print or Save PDF
          </button>
        </>
      }
    >
      <div className="receipt" ref={paper}>
        <div className="receipt-top">
          <strong>ClickNGo</strong>
          <span>{formatDateTime(payment.createdAt)}</span>
        </div>

        <dl className="receipt-people">
          <div>
            <dt>Paid by</dt>
            <dd>{user.name}<br />{user.email}</dd>
          </div>
          <div>
            <dt>Paid with</dt>
            <dd>{payment.provider === "stripe" ? "Stripe (sandbox)" : "Test payment"}</dd>
          </div>
          <div>
            <dt>Transaction no.</dt>
            <dd>{payment.transactionId}</dd>
          </div>
        </dl>

        <table>
          <thead>
            <tr><th>Item</th><th>Amount</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>
                {payment.planName} website template<br />
                <small>{name}, one-time payment</small>
              </td>
              <td>{formatPrice(payment.amount)}</td>
            </tr>
          </tbody>
        </table>

        <p className="receipt-total">
          <span>Total paid</span><span>{formatPrice(payment.amount)}</span>
        </p>

        <p className="receipt-note">
          Test payment. No real money was charged, and this is not a tax
          invoice.
        </p>
      </div>
    </Modal>
  );
}

export default ReceiptModal;

