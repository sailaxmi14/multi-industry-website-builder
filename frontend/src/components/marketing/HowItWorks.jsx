import { LuCheck, LuCopy } from "react-icons/lu";

import { plans } from "../../data/plans";
import { formatPrice } from "../../utils/format";
import TemplateThumbnail from "../templates/TemplateThumbnail";
import examples from "./examples";
import useInView from "./useInView";

const restaurant = examples.find(({ key }) => key === "restaurant");
const { companyInfo } = restaurant.business;

const formSections = [
  "Company", "Branding", "Services", "Numbers", "Map", "Contact"
];

function FormPicture() {
  return (
    <div className="mini-form">
      <ol className="mini-sections">
        {formSections.map((name, index) => (
          <li key={name} className={index < 2 ? "is-done" : ""}>
            <i>{index < 2 ? <LuCheck /> : index + 1}</i> {name}
          </li>
        ))}
      </ol>

      <div className="mini-fields">
        <b>Company name</b>
        <span>{companyInfo.companyName}</span>
        <b>Tagline</b>
        <span className="is-typing">Slow-cooked Indian food</span>
        <b>Industry</b>
        <span>Restaurant</span>
      </div>
    </div>
  );
}

function TemplatesPicture() {
  const [ref, seen] = useInView();

  return (
    <div className="mini-templates" ref={ref}>
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={plan.name === "Professional" ? "is-chosen" : ""}
        >
          {seen && (
            <TemplateThumbnail
              planName={plan.name}
              business={restaurant.business}
              theme={restaurant.theme}
            />
          )}
          <p>{plan.name} <span>{formatPrice(plan.price)}</span></p>
        </div>
      ))}
    </div>
  );
}

function LinkPicture() {
  return (
    <div className="mini-link">
      <span className="mini-tick"><LuCheck /></span>
      <strong>{companyInfo.companyName} is live</strong>
      <p>Test payment of {formatPrice(2999)} received</p>
      <div>
        <span>/site/{restaurant.slug}</span>
        <b><LuCopy /> Copy Link</b>
      </div>
    </div>
  );
}

function EditPicture() {
  return (
    <div className="mini-edit">
      <div className="mini-edit-form">
        <b>Phone number</b>
        <span className="is-typing">+91 484 400 5500</span>
        <em>Save Changes</em>
      </div>
      <div className="mini-edit-site">
        <small>On your live website</small>
        <p><s>+91 484 400 1234</s></p>
        <p>+91 484 400 5500</p>
      </div>
    </div>
  );
}

const steps = [
  [FormPicture, "Fill in one form",
    "Company details, photos, services, reviews and your map link. Six short sections, saved together."],
  [TemplatesPicture, "Choose a design",
    "See your own details in all four templates before you decide."],
  [LinkPicture, "Get your live link",
    "Your website opens at its own address as soon as the test payment succeeds."],
  [EditPicture, "Change it any time",
    "Edit a phone number or a photo in the dashboard and the live page follows."]
];

function HowItWorks() {
  return (
    <section className="page-wrap page-section" id="how-it-works">
      <div className="part-head">
        <h2>From blank form to live website in one sitting</h2>
      </div>

      <ol className="how-steps">
        {steps.map(([Picture, title, text]) => (
          <li key={title}>
            <div className="step-picture" aria-hidden="true"><Picture /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default HowItWorks;
