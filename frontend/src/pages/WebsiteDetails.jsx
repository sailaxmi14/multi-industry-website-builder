import { useMemo, useState } from "react";
import {
  LuArrowLeft, LuPalette, LuPencil, LuReceipt, LuSearchX, LuShare2
} from "react-icons/lu";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import LoadError from "../components/dashboard/LoadError";
import PageHead from "../components/dashboard/PageHead";
import PageSkeleton from "../components/dashboard/PageSkeleton";
import ReceiptModal from "../components/dashboard/ReceiptModal";
import { LiveLink } from "../components/dashboard/ShareModal";
import SiteMenu from "../components/dashboard/SiteMenu";
import SiteStatus from "../components/dashboard/SiteStatus";
import { MainAction, SiteLogo } from "../components/dashboard/WebsiteCard";
import ThemeStudio from "../components/design/ThemeStudio";
import TemplatePreview from "../components/templates/TemplatePreview";
import DevicePreview, { DeviceSwitch } from "../components/ui/DevicePreview";
import useResource from "../hooks/useResource";
import useSiteActions from "../hooks/useSiteActions";
import useSiteTheme, { useSavedTheme } from "../hooks/useSiteTheme";
import { saveDesign } from "../services/dashboardService";
import { mapAPIToBusiness } from "../utils/businessMapper";
import { formatDate, formatPrice } from "../utils/format";
import { siteState } from "../utils/siteState";

function Preview({ website }) {
  const [device, setDevice] = useState(
    () => (window.innerWidth <= 600 ? "phone" : "desktop")
  );
  const theme = useSiteTheme(website.industry, website.design);
  const business = useMemo(() => mapAPIToBusiness(website), [website]);

  return (
    <section className="panel web-preview">
      <header className="panel-head">
        <div>
          <h2>{website.isPaid ? "Your website" : "How it could look"}</h2>
          <p>
            {website.isPaid
              ? "Exactly what visitors see. Scroll inside to look around."
              : "Shown with the Premium template. You choose one of four."}
          </p>
        </div>
        <DeviceSwitch value={device} onChange={setDevice} />
      </header>

      <DevicePreview device={device} label={`${website.companyName} preview`}>
        <TemplatePreview
          key={device}
          planName={website.selectedPlan || "Premium"}
          business={business}
          theme={theme}
        />
      </DevicePreview>
    </section>
  );
}

function PlanPanel({ website }) {
  const { data } = useResource("/orders");
  const [receipt, setReceipt] = useState(false);
  const payment = data?.payments
    .find(({ websiteId, paymentStatus }) =>
      websiteId === website.id && (paymentStatus === "paid" || paymentStatus === "Success")
    );

  return (
    <section className="panel">
      <header className="panel-head"><h2>Template and payment</h2></header>

      <dl className="detail-list">
        <div><dt>Template</dt><dd>{website.selectedPlan}</dd></div>
        <div><dt>Paid once</dt><dd>{formatPrice(website.price)}</dd></div>
        {payment && (
          <div><dt>Paid on</dt><dd>{formatDate(payment.createdAt)}</dd></div>
        )}
        <div><dt>Edits</dt><dd>As many as you like</dd></div>
      </dl>

      {payment && (
        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={() => setReceipt(true)}
        >
          <LuReceipt aria-hidden="true" /> View Receipt
        </button>
      )}

      {receipt && (
        <ReceiptModal payment={payment} onClose={() => setReceipt(false)} />
      )}
    </section>
  );
}

// The theme studio for this website. A draft is shown as Premium, like the
// preview on the page.
function Studio({ website, onClose }) {
  const savedTheme = useSavedTheme(website.industry);
  const business = useMemo(() => mapAPIToBusiness(website), [website]);
  const isLive = siteState(website) === "live";

  const save = async (design) => {
    await saveDesign(website.id, design);
    toast.success(
      isLive ? "Theme saved. Your live website is updated." : "Theme saved."
    );
  };

  return (
    <ThemeStudio
      business={business}
      industry={business.companyInfo.industry}
      savedTheme={savedTheme}
      design={website.design}
      planName={website.selectedPlan || "Premium"}
      isLive={isLive}
      onSave={save}
      onClose={onClose}
    />
  );
}

function Details({ website }) {
  const navigate = useNavigate();
  const [designing, setDesigning] = useState(false);
  const { act, dialog } = useSiteActions({
    onDeleted: () => navigate("/websites", { replace: true })
  });
  const state = siteState(website);

  return (
    <>
      <PageHead
        tabTitle={website.companyName}
        title={
          <span className="web-title">
            <SiteLogo website={website} />
            <span>{website.companyName}</span>
            <SiteStatus website={website} />
          </span>
        }
      >
        <MainAction website={website} act={act} />
        <Link
          to={`/business-form?id=${website.id}`}
          className="btn btn-outline-primary"
        >
          <LuPencil aria-hidden="true" /> Edit Details
        </Link>
        <button
          type="button"
          className="btn btn-outline-primary customise-button"
          onClick={() => setDesigning(true)}
        >
          <LuPalette aria-hidden="true" /> Customise Theme
        </button>
        <SiteMenu website={website} act={act} showManage={false} />
      </PageHead>

      <div className="web-columns">
        <div>
          <Preview website={website} />
        </div>

        <div>
          {state === "live" && (
            <section className="panel">
              <header className="panel-head"><h2>Website link</h2></header>
              <LiveLink website={website} />
              <button
                type="button"
                className="btn btn-outline-primary btn-block"
                onClick={() => act("share", website)}
              >
                <LuShare2 aria-hidden="true" /> Share & QR Code
              </button>
            </section>
          )}
          {website.isPaid && <PlanPanel website={website} />}
        </div>
      </div>

      {dialog}
      {designing && (
        <Studio website={website} onClose={() => setDesigning(false)} />
      )}
    </>
  );
}

function WebsiteDetails() {
  const { id } = useParams();
  const { data, error, failed, reload } = useResource("/website");
  const website = data?.websites.find((site) => site.id === id);

  return (
    <>
      <Link to="/websites" className="back-link">
        <LuArrowLeft aria-hidden="true" /> My websites
      </Link>

      {failed && <LoadError text={error} onRetry={reload} />}
      {!failed && !data && <PageSkeleton />}

      {data && !website && (
        <section className="panel empty">
          <LuSearchX className="empty-icon" aria-hidden="true" />
          <h1>This website was not found</h1>
          <p>It may have been deleted, or it belongs to another account.</p>
          <Link to="/websites" className="btn btn-primary">
            Open My Websites
          </Link>
        </section>
      )}

      {website && <Details key={website.id} website={website} />}
    </>
  );
}

export default WebsiteDetails;
