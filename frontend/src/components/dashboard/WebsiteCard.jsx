import {
  LuExternalLink, LuPencil, LuPower
} from "react-icons/lu";
import { Link } from "react-router-dom";

import industryThemes from "../../data/industryThemes";
import { getIndustryName } from "../../utils/businessMapper";
import { siteUrl, timeAgo } from "../../utils/format";
import { siteState } from "../../utils/siteState";
import SafeImage from "../templates/SafeImage";
import ThemeIcon from "../templates/ThemeIcon";
import { LiveLink } from "./ShareModal";
import SiteMenu from "./SiteMenu";
import SiteStatus from "./SiteStatus";
import SiteThumbnail from "./SiteThumbnail";

export function SiteLogo({ website }) {
  const theme = industryThemes[getIndustryName(website.industry)];

  return (
    <span className="web-logo">
      <SafeImage
        src={website.logoUrl}
        alt=""
        fallback={<ThemeIcon theme={theme} />}
      />
    </span>
  );
}

// The most useful next step for the state the website is in
export function MainAction({ website, act }) {
  const state = siteState(website);

  if (state === "draft") {
    return (
      <Link to={`/templates?id=${website.id}`} className="btn btn-primary">
        Choose Template
      </Link>
    );
  }

  if (state === "offline") {
    return (
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => act("visibility", website)}
      >
        <LuPower aria-hidden="true" /> Bring Online
      </button>
    );
  }

  return (
    <a
      href={siteUrl(website.slug)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primary"
    >
      <LuExternalLink aria-hidden="true" /> View Website
    </a>
  );
}

function WebsiteCard({ website, act }) {
  const state = siteState(website);
  const theme = industryThemes[getIndustryName(website.industry)];

  return (
    <article className={`web-card is-${state}`}>
      <div className="web-card-picture">
        <SiteThumbnail website={website} />
        <SiteStatus website={website} />
        <Link
          to={`/websites/${website.id}`}
          className="cover-link"
          aria-label={`Manage ${website.companyName}`}
        />
      </div>

      <div className="web-card-body">
        <div className="web-card-head">
          <SiteLogo website={website} />
          <div>
            <h3>
              <Link to={`/websites/${website.id}`}>{website.companyName}</Link>
            </h3>
            <p>{theme.label}</p>
          </div>
        </div>

        {state === "live" && <LiveLink website={website} />}
        {state === "draft" && (
          <p className="web-card-hint">
            Details saved. Choose a template and complete the payment to get
            your live link.
          </p>
        )}

        {state === "draft" && (
          <dl className="web-card-facts">
            <div><dt>Saved</dt><dd>{timeAgo(website.updatedAt)}</dd></div>
          </dl>
        )}

        <div className="web-card-actions">
          <MainAction website={website} act={act} />
          <Link
            to={`/business-form?id=${website.id}`}
            className="btn btn-outline-primary"
          >
            <LuPencil aria-hidden="true" /> Edit Details
          </Link>
          <SiteMenu website={website} act={act} />
        </div>
      </div>
    </article>
  );
}

export default WebsiteCard;
