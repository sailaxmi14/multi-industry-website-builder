import { LuArrowRight, LuMapPin } from "react-icons/lu";
import { renderSVG } from "uqr";

import { groupHours, openStatus } from "../../utils/openingHours";
import examples from "./examples";
import MapDrawing from "./MapDrawing";

import "../../assets/styles/marketing/after-launch.css";

const restaurant = examples.find(({ key }) => key === "restaurant");
const { openingHours } = restaurant.business.extras;

// A real code: it opens the restaurant example on a phone
const qrCode = renderSVG(
  `${window.location.origin}/examples/restaurant/premium`,
  { border: 0, blackColor: "#0f1a2e", whiteColor: "transparent" }
);

function AfterLaunch() {
  const status = openStatus(openingHours);

  return (
    <section className="page-wrap page-section">
      <div className="part-head is-split">
        <h2>Going live is the start</h2>
        <p>
          Every website comes with a dashboard, so you can keep your page up
          to date.
        </p>
      </div>

      <div className="bento">
        <article className="bento-qr">
          <div>
            <h3>A QR code for your counter</h3>
            <p>
              Print it on menus, bills or your shop window. This one works: it
              opens our restaurant example.
            </p>
          </div>
          <span
            className="sample-qr"
            role="img"
            aria-label="QR code that opens the restaurant example"
            dangerouslySetInnerHTML={{ __html: qrCode }}
          />
        </article>

        <article className="bento-hours">
          <h3>Opening hours that keep time</h3>
          <p className="hours-now">
            <span className={`pill ${status.isOpen ? "is-good" : "is-wait"}`}>
              <i className="dot" /> {status.text}
            </span>
          </p>
          <dl>
            {groupHours(openingHours).map(({ days, time }) => (
              <div key={days}><dt>{days}</dt><dd>{time}</dd></div>
            ))}
          </dl>
          <p className="bento-note">
            Spice Garden, our example, at this moment in India.
          </p>
        </article>

        <article className="bento-map">
          <MapDrawing />
          <div className="map-card">
            <LuMapPin aria-hidden="true" />
            <span><strong>Spice Garden</strong> 18 Princess Street, Fort Kochi</span>
          </div>
          <div>
            <h3>Customers find your door</h3>
            <p>Paste a Google Maps link and a live map appears on your page.</p>
          </div>
        </article>

        <article className="bento-edit">
          <h3>Update prices, photos or people</h3>
          <p>Press Edit Details, change it, save. Your link stays the same.</p>
          <div className="demo-edit" aria-hidden="true">
            <span>Weekday lunch <s>12 pm – 3 pm</s></span>
            <LuArrowRight />
            <span>Weekday lunch <b>12 pm – 4 pm</b></span>
          </div>
        </article>
      </div>
    </section>
  );
}

export default AfterLaunch;
