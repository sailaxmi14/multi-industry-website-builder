import { LuArrowRight, LuGlobe } from "react-icons/lu";
import { Link } from "react-router-dom";

import FirstWebsite from "../components/dashboard/FirstWebsite";
import LoadError from "../components/dashboard/LoadError";
import PageHead from "../components/dashboard/PageHead";
import PageSkeleton from "../components/dashboard/PageSkeleton";
import StatTiles from "../components/dashboard/StatTiles";
import WebsiteCard from "../components/dashboard/WebsiteCard";
import WelcomeModal from "../components/dashboard/WelcomeModal";
import { useAuth } from "../context/AuthContext";
import useResource from "../hooks/useResource";
import useSiteActions from "../hooks/useSiteActions";
import useToday from "../hooks/useToday";
import { plural } from "../utils/format";
import { siteState } from "../utils/siteState";

const CARDS_SHOWN = 3;

const greeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";

  return hour < 17 ? "Good afternoon" : "Good evening";
};

function Overview({ websites }) {
  const { act, dialog } = useSiteActions();
  const live = websites.filter((site) => siteState(site) === "live");

  const tiles = [
    {
      label: "Live websites", Icon: LuGlobe, to: "/websites",
      value: live.length, note: `of ${plural(websites.length, "website")}`
    }
  ];

  return (
    <>
      <div className="dashboard-live-stat">
        <StatTiles tiles={tiles} />
      </div>

      <header className="section-head">
        <h2>My websites</h2>
        <Link to="/websites">
          View All <LuArrowRight aria-hidden="true" />
        </Link>
      </header>

      <div className="web-cards">
        {websites.slice(0, CARDS_SHOWN).map((website) => (
          <WebsiteCard
            key={website.id}
            website={website}
            act={act}
          />
        ))}
      </div>

      {dialog}
    </>
  );
}

const Dashboard = () => {
  const { user } = useAuth();
  const { data, error, failed, reload } = useResource("/website");
  const today = useToday();

  const firstName = user?.name?.split(" ")[0];
  const websites = data?.websites;

  return (
    <>
      <PageHead
        tabTitle="Dashboard"
        title={firstName ? `${greeting()}, ${firstName}` : greeting()}
        text={today}
      />

      {failed && (
        <LoadError
          title="Your websites could not be loaded"
          text={error}
          onRetry={reload}
        />
      )}

      {!failed && !websites && <PageSkeleton />}

      {websites?.length === 0 && (
        <>
          <FirstWebsite />
          <WelcomeModal key={user.id} user={user} />
        </>
      )}

      {websites?.length > 0 && <Overview websites={websites} />}
    </>
  );
};

export default Dashboard;
