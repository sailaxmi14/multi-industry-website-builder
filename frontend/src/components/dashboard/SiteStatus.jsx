import { siteState, stateNames } from "../../utils/siteState";

const tones = { live: "is-good", draft: "is-wait" };

function SiteStatus({ website }) {
  const state = siteState(website);

  if (state === "offline") return null;

  return (
    <span className={`pill ${tones[state]}`}>
      <i className="dot" /> {stateNames[state]}
    </span>
  );
}

export default SiteStatus;
