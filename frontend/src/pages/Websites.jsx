import { useState } from "react";
import { LuPlus, LuSearch, LuSearchX } from "react-icons/lu";
import { Link } from "react-router-dom";

import FirstWebsite from "../components/dashboard/FirstWebsite";
import LoadError from "../components/dashboard/LoadError";
import PageHead from "../components/dashboard/PageHead";
import PageSkeleton from "../components/dashboard/PageSkeleton";
import WebsiteCard from "../components/dashboard/WebsiteCard";
import Segments from "../components/ui/Segments";
import useResource from "../hooks/useResource";
import useSiteActions from "../hooks/useSiteActions";
import { siteState } from "../utils/siteState";

const sorts = {
  updated: ["Last changed", (a, b) =>
    new Date(b.updatedAt) - new Date(a.updatedAt)],
  name: ["Name, A to Z", (a, b) => a.companyName.localeCompare(b.companyName)]
};

function WebsiteList({ websites }) {
  const { act, dialog } = useSiteActions();
  const [query, setQuery] = useState("");
  const [state, setState] = useState("all");
  const [sort, setSort] = useState("updated");

  const count = (name) =>
    websites.filter((site) => siteState(site) === name).length;

  const shown = websites
    .filter((site) =>
      (state === "all" || siteState(site) === state) &&
      `${site.companyName} ${site.tagline} ${site.slug || ""}`
        .toLowerCase().includes(query.trim().toLowerCase())
    )
    .sort((a, b) => sorts[sort][1](a, b));

  return (
    <>
      <div className="toolbar">
        <label className="search-field">
          <LuSearch aria-hidden="true" />
          <span className="visually-hidden">Search websites</span>
          <input
            type="search"
            className="form-control"
            placeholder="Search websites"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <Segments
          label="Show"
          options={[
            ["all", "All", websites.length],
            ["live", "Live", count("live")],
            ["draft", "Not published", count("draft")]
          ]}
          value={state}
          onChange={setState}
        />

        <label className="sort-field">
          <span>Sort by</span>
          <select
            className="form-select"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            {Object.entries(sorts).map(([key, [label]]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </label>
      </div>

      {shown.length ? (
        <div className="web-cards">
          {shown.map((website) => (
            <WebsiteCard
              key={website.id}
              website={website}
              act={act}
            />
          ))}
        </div>
      ) : (
        <section className="panel empty">
          <LuSearchX className="empty-icon" aria-hidden="true" />
          <h2>No website matches</h2>
          <p>Try another name, or show all websites.</p>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => {
              setQuery("");
              setState("all");
            }}
          >
            Show All Websites
          </button>
        </section>
      )}

      {dialog}
    </>
  );
}

function Websites() {
  const { data, error, failed, reload } = useResource("/website");
  const websites = data?.websites;

  return (
    <>
      <PageHead
        title="My websites"
        text="View, edit, share or pause any of your business websites."
      >
        <Link to="/business-form" className="btn btn-primary">
          <LuPlus aria-hidden="true" /> Create Website
        </Link>
      </PageHead>

      {failed && <LoadError text={error} onRetry={reload} />}
      {!failed && !websites && <PageSkeleton />}
      {websites?.length === 0 && <FirstWebsite />}
      {websites?.length > 0 && <WebsiteList websites={websites} />}
    </>
  );
}

export default Websites;
