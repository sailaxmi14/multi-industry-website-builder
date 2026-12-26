import { useState } from "react";
import {
  LuCircleAlert, LuExternalLink, LuLock, LuShieldCheck, LuX
} from "react-icons/lu";

import { formatPrice } from "../../utils/format";
import TemplateThumbnail from "../templates/TemplateThumbnail";
import ThemeIcon from "../templates/ThemeIcon";
import Modal from "../ui/Modal";
import PaymentMethods from "./PaymentMethods";

function OrderSummary({ plan, business, theme }) {
  const isCustomised = Object.keys(business.design || {}).length > 0;

  return (
    <div className="order-summary">
      <h2>Order Summary</h2>

      <TemplateThumbnail
        planName={plan.name}
        business={business}
        theme={theme}
      />

      <dl className="detail-list">
        <div>
          <dt>Business</dt>
          <dd>{business.companyInfo.companyName}</dd>
        </div>
        <div>
          <dt>Industry theme</dt>
          <dd>
            <span
              className="theme-chip"
              style={{ background: theme.primaryColor }}
            >
              <ThemeIcon theme={theme} />
            </span>
            {theme.label}{isCustomised && ", customised"}
          </dd>
        </div>
        <div><dt>Template</dt><dd>{plan.name}</dd></div>
        <div className="order-total">
          <dt>Total, paid once</dt>
          <dd>{formatPrice(plan.price)}</dd>
        </div>
      </dl>
    </div>
  );
}

// onPay receives the chosen way to pay: "stripe", "upi", "card" or "bank"
function CheckoutModal({
  plan, business, theme, stripe, error, onPay, onClose
}) {
  const [method, setMethod] = useState(stripe ? "stripe" : "upi");
  const [mockOutcome, setMockOutcome] = useState("success");
  const isStripe = method === "stripe";

  return (
    <Modal
      size="large"
      className="checkout"
      label="Checkout"
      onClose={onClose}
    >
      {(close) => (
        <>
          <button
            type="button"
            className="btn btn-quiet icon-button checkout-close"
            aria-label="Close"
            onClick={close}
          >
            <LuX aria-hidden="true" />
          </button>

          <OrderSummary plan={plan} business={business} theme={theme} />

          <div className="checkout-pay">
            <h2>Payment</h2>

            <p className="test-note">
              <LuShieldCheck aria-hidden="true" />
              <span>
                <strong>Test payment.</strong> No real money is charged.{" "}
                {isStripe
                  ? "Type Stripe’s test card on the next page, never your own card."
                  : "The details below are filled in for you."}
              </span>
            </p>

            {error && (
              <div className="alert alert-danger" role="alert">
                <LuCircleAlert aria-hidden="true" /> {error}
              </div>
            )}

            <PaymentMethods
              stripe={stripe}
              value={method}
              onChange={setMethod}
            />

            {!isStripe && (
              <div className="form-group mock-outcome">
                <label htmlFor="mock-outcome">Simulated checkout result</label>
                <select
                  id="mock-outcome"
                  className="form-control"
                  value={mockOutcome}
                  onChange={(event) => setMockOutcome(event.target.value)}
                >
                  <option value="success">Successful</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
                <small>
                  Pending and failed attempts are saved in Billing and do not publish the website.
                </small>
              </div>
            )}

            <div className="checkout-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => onPay(method, mockOutcome)}
              >
                {isStripe
                  ? <LuExternalLink aria-hidden="true" />
                  : <LuLock aria-hidden="true" />}{" "}
                Pay {formatPrice(plan.price)}{isStripe && " With Stripe"}
              </button>
              <button type="button" className="btn btn-quiet" onClick={close}>
                Cancel
              </button>
            </div>

            <p className="checkout-foot">
              Your website is published as soon as the payment succeeds. You
              can edit every detail afterwards, as often as you like.
            </p>
          </div>
        </>
      )}
    </Modal>
  );
}

export default CheckoutModal;
