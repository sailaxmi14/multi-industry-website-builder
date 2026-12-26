import { useState } from "react";
import { LuGlobe, LuIndianRupee, LuInfo, LuReceipt } from "react-icons/lu";
import { Link } from "react-router-dom";

import LoadError from "../components/dashboard/LoadError";
import PageHead from "../components/dashboard/PageHead";
import PageSkeleton from "../components/dashboard/PageSkeleton";
import ReceiptModal from "../components/dashboard/ReceiptModal";
import StatTiles from "../components/dashboard/StatTiles";
import useResource from "../hooks/useResource";
import { formatDate, formatPrice } from "../utils/format";

const paymentStatus = (status) => {
  if (status === "paid" || status === "Success") {
    return { label: "Success", className: "is-good" };
  }

  if (status === "Pending") {
    return { label: status, className: "is-wait" };
  }

  if (status === "Failed") {
    return { label: status, className: "is-failed" };
  }

  return { label: status || "Unknown", className: "" };
};

function Billing() {
  const { data, error, failed, reload } = useResource("/orders");
  const { data: websiteData } = useResource("/website");
  const [receipt, setReceipt] = useState(null);
  const payments = data?.payments;
  const completed = payments?.filter((payment) =>
    payment.paymentStatus === "paid" || payment.paymentStatus === "Success"
  ) || [];
  const latestPayment = payments?.[0];

  return (
    <>
      <PageHead
        title="Billing"
        text="You pay once for each website. There is no monthly fee and no limit on edits."
      />

      {failed && <LoadError text={error} onRetry={reload} />}
      {!failed && !payments && <PageSkeleton rows={1} />}

      {payments?.length === 0 && (
        <section className="panel empty">
          <LuReceipt className="empty-icon" aria-hidden="true" />
          <h2>No payments yet</h2>
          <p>Your receipts appear here after you publish a website.</p>
          <Link to="/pricing" className="btn btn-primary">See Prices</Link>
        </section>
      )}

      {payments?.length > 0 && (
        <>
          {websiteData?.websites?.some((website) => website.isPaid) && (
            <section className="panel current-plans">
              <header className="panel-head"><h2>Current plans</h2></header>
              <div className="current-plan-list">
                {websiteData.websites
                  .filter((website) => website.isPaid)
                  .map((website) => (
                  <div className="current-plan" key={website.id}>
                    <div>
                      <strong>{website.companyName}</strong>
                      <span>{website.selectedPlan} - {formatPrice(website.price)}</span>
                    </div>
                    <Link className="btn btn-outline-primary btn-sm" to={`/websites/${website.id}`}>
                      Manage website
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}
          <StatTiles
            tiles={[
              {
                label: "Total paid", Icon: LuIndianRupee,
                value: formatPrice(
                  completed.reduce((total, { amount }) => total + amount, 0)
                ),
                note: "Test payments"
              },
              {
                label: "Websites bought", Icon: LuGlobe,
                value: completed.length, note: "One payment each"
              },
              {
                label: "Last payment", Icon: LuReceipt,
                value: latestPayment ? formatPrice(latestPayment.amount) : "â€”",
                note: latestPayment
                  ? `${formatDate(latestPayment.createdAt)} - ${paymentStatus(latestPayment.paymentStatus).label}`
                  : "No payments yet"
              }
            ]}
          />

          <section className="panel">
            <header className="panel-head"><h2>Payment history</h2></header>

            <table className="data-table is-stacked">
              <thead>
                <tr>
                  <th>Website</th><th>Plan</th><th>Date</th>
                  <th>Status</th><th>Amount</th><th>Payment reference</th>
                  <th><span className="visually-hidden">Receipt</span></th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => {
                  const status = paymentStatus(payment.paymentStatus);

                  return (
                    <tr key={payment.id}>
                      <td>
                        {payment.companyName
                          ? (
                            <Link to={`/websites/${payment.websiteId}`}>
                              {payment.companyName}
                            </Link>
                          )
                          : <span className="is-muted">Deleted website</span>}
                      </td>
                      <td data-label="Plan">{payment.planName}</td>
                      <td data-label="Date">{formatDate(payment.createdAt)}</td>
                      <td data-label="Status">
                        <span className={`pill ${status.className}`}>
                          {status.label}
                        </span>
                      </td>
                      <td data-label="Amount">
                        <strong>{formatPrice(payment.amount)}</strong>
                      </td>
                      <td data-label="Payment reference">
                        <code className="payment-reference">
                          {payment.transactionId || "Not assigned"}
                        </code>
                      </td>
                      <td>
                        {(payment.paymentStatus === "paid" ||
                          payment.paymentStatus === "Success") && (
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => setReceipt(payment)}
                          >
                            <LuReceipt aria-hidden="true" /> Receipt
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        </>
      )}

      <p className="page-note">
        <LuInfo aria-hidden="true" /> Payments run in test mode. No real money
        is charged, and ClickNGo never sees or stores card details.
      </p>

      {receipt && (
        <ReceiptModal payment={receipt} onClose={() => setReceipt(null)} />
      )}
    </>
  );
}

export default Billing;

