import { LuCreditCard, LuLandmark, LuSmartphone } from "react-icons/lu";

const stripeMethod = {
  key: "stripe", label: "Card with Stripe", Icon: LuCreditCard,
  details: [
    ["Test card number", "4242 4242 4242 4242"],
    ["Expiry", "Any future date"],
    ["CVC", "Any 3 digits"]
  ]
};

// Fixed test details. Nobody types real payment data into this website.
const simulatedMethods = [
  {
    key: "upi", label: "UPI", Icon: LuSmartphone,
    details: [["UPI ID", "success@testbank"]]
  },
  {
    key: "card", label: "Card", Icon: LuCreditCard,
    details: [
      ["Card number", "4111 1111 1111 1111"],
      ["Expiry", "12 / 34"],
      ["CVV", "123"]
    ]
  },
  {
    key: "bank", label: "Net banking", Icon: LuLandmark,
    details: [["Bank", "ClickNGo Test Bank"], ["Customer ID", "TEST-0001"]]
  }
];

// Stripe takes the place of the simulated card when the server offers it
function PaymentMethods({ stripe, value, disabled, onChange }) {
  const methods = stripe
    ? [stripeMethod, ...simulatedMethods.filter(({ key }) => key !== "card")]
    : simulatedMethods;

  return (
    <fieldset className="methods" disabled={disabled}>
      <legend>Pay with</legend>

      {methods.map(({ key, label, Icon, details }) => {
        const chosen = key === value;

        return (
          <div key={key} className={`method${chosen ? " is-chosen" : ""}`}>
            <label>
              <input
                type="radio"
                name="payment-method"
                value={key}
                checked={chosen}
                onChange={() => onChange(key)}
              />
              <Icon aria-hidden="true" /> {label}
              {key === "stripe" && <span className="pill">Sandbox</span>}
              {key !== "stripe" && stripe && (
                <span className="pill">Simulated</span>
              )}
            </label>

            {chosen && (
              <dl>
                {details.map(([name, text]) => (
                  <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
                ))}
              </dl>
            )}
          </div>
        );
      })}
    </fieldset>
  );
}

export default PaymentMethods;

