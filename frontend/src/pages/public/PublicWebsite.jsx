import { useEffect, useMemo, useState } from "react";
import { LuGlobe, LuWifiOff } from "react-icons/lu";
import { Link, useParams } from "react-router-dom";

import SiteLoading from "../../components/templates/SiteLoading";
import TemplatePreview from "../../components/templates/TemplatePreview";
import { getPublicWebsite } from "../../services/publicService";
import { mapAPIToBusiness } from "../../utils/businessMapper";
import { applySiteHead } from "../../utils/siteHead";
import { buildTheme } from "../../utils/theme";

function PublicWebsite() {
  const { slug } = useParams();

  // A new address starts again from the loading state
  return <PublishedSite key={slug} slug={slug} />;
}

function PublishedSite({ slug }) {
  const [data, setData] = useState(null);
  const [problem, setProblem] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;

    getPublicWebsite(slug)
      .then((response) => {
        if (!active) return;

        setData(response);
      })
      .catch((error) => {
        if (!active) return;

        // Unpaid, unpublished and unknown addresses look the same, so
        // nothing about a client's draft is revealed.
        setProblem([400, 404].includes(error.status) ? "unpublished" : "offline");
      });

    return () => {
      active = false;
    };
  }, [slug, reload]);

  // Title, description and tab icon of the client while the site is open
  useEffect(() => data ? applySiteHead(data.website) : undefined, [data]);

  if (problem === "unpublished") {
    return (
      <main className="notice">
        <LuGlobe aria-hidden="true" />
        <h1>Not Published</h1>
        <p>
          There is no website open at this address right now. If this is your
          business, log in to publish it or bring it back online.
        </p>
        <Link to="/dashboard" className="btn btn-primary">
          Go to Dashboard
        </Link>
      </main>
    );
  }

  if (problem) {
    return (
      <main className="notice">
        <LuWifiOff aria-hidden="true" />
        <h1>This website could not be loaded</h1>
        <p>Check your internet connection and try again.</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setProblem("");
            setReload((count) => count + 1);
          }}
        >
          Try Again
        </button>
      </main>
    );
  }

  if (!data) return <SiteLoading />;

  return <LiveSite {...data} />;
}

function LiveSite({ website, theme }) {
  const business = useMemo(() => mapAPIToBusiness(website), [website]);
  const siteTheme = useMemo(
    () => buildTheme(business.companyInfo.industry, theme, business.design),
    [business, theme]
  );

  return (
    <TemplatePreview
      planName={website.selectedPlan}
      business={business}
      theme={siteTheme}
    />
  );
}

export default PublicWebsite;
