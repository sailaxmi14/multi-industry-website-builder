import { LuArrowRight, LuEye } from "react-icons/lu";
import { Link } from "react-router-dom";

import exampleSites from "../../data/exampleSites";
import { buildTheme } from "../../utils/theme";
import TemplateThumbnail from "../templates/TemplateThumbnail";
import { BrowserFrame } from "../ui/DeviceFrame";

const journey = [
  ["Fill in the business form", "Company details, photos, services and your map."],
  ["Choose a template", "Compare 4 designs that already show your details."],
  ["Complete the test payment", "No real money is charged."],
  ["Share your live link", "Your website opens at once, for anyone."]
];

// Shown on the dashboard until the first website exists
function FirstWebsite() {
  const industry = "Restaurant";

  return (
    <section className="panel first-site">
      <div>
        <h2>Create your first website</h2>
        <p>Four steps from your business details to a live link.</p>

        <ol className="journey">
          {journey.map(([title, text], index) => (
            <li key={title}>
              <span className="flow-dot">{index + 1}</span>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>

        <div className="first-site-actions">
          <Link to="/business-form" className="btn btn-primary btn-lg">
            Start With Business Details <LuArrowRight aria-hidden="true" />
          </Link>
          <Link to="/examples" className="btn btn-quiet btn-lg">
            <LuEye aria-hidden="true" /> See Examples
          </Link>
        </div>
      </div>

      <BrowserFrame address={`${window.location.host}/site/your-business`}>
        <TemplateThumbnail
          planName="Premium"
          business={exampleSites[industry].business}
          theme={buildTheme(industry)}
        />
      </BrowserFrame>
    </section>
  );
}

export default FirstWebsite;
