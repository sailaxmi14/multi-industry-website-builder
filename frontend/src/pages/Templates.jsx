import { useEffect, useMemo, useState } from "react";
import {
  LuCircleAlert, LuLayoutTemplate, LuMonitor, LuPencil, LuRotateCw, LuSmartphone
} from "react-icons/lu";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

import CheckoutModal from "../components/checkout/CheckoutModal";
import PlanCard from "../components/checkout/PlanCard";
import PreviewModal from "../components/checkout/PreviewModal";
import ProcessingModal from "../components/checkout/ProcessingModal";
import SuccessModal from "../components/checkout/SuccessModal";
import FlowSteps from "../components/dashboard/FlowSteps";
import PageHead from "../components/dashboard/PageHead";
import PageSkeleton from "../components/dashboard/PageSkeleton";
import ThemeBar from "../components/design/ThemeBar";
import ThemeStudio from "../components/design/ThemeStudio";
import Segments from "../components/ui/Segments";
import useCheckout from "../hooks/useCheckout";
import useSavedDesign from "../hooks/useSavedDesign";
import api from "../services/api";
import { getBusinessById } from "../services/businessService";
import { hasStripe } from "../services/paymentService";
import { mapAPIToBusiness } from "../utils/businessMapper";
import { buildTheme } from "../utils/theme";

// Loads everything the gallery needs
async function loadGallery(businessId) {
  const { website } = await getBusinessById(businessId);

  const [pricing, themes, stripe] = await Promise.all([
    api.get("/pricing"),
    api.get(`/themes/${encodeURIComponent(website.industry)}`),
    hasStripe()
  ]);

  return {
    paid: website.isPaid,
    business: mapAPIToBusiness(website),
    plans: pricing.data.plans,
    savedTheme: themes.data.theme,
    stripe
  };
}

// The first template that shows everything the client filled in
function fittingPlan({ servicesPortfolio, reviewsTestimonials }) {
  const { portfolio, gallery } = servicesPortfolio;

  return portfolio.length || gallery.length || reviewsTestimonials.reviews.length
    ? "Professional"
    : "Standard";
}

// Loads the website first, then shows its templates
function TemplateLoader({ businessId, sessionId }) {
  const [gallery, setGallery] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    loadGallery(businessId)
      .then((data) => active && setGallery(data))
      .catch((err) => {
        if (active) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "The templates could not be loaded."
          );
        }
      });

    return () => {
      active = false;
    };
  }, [businessId]);

  if (error) {
    return (
      <section className="panel empty">
        <h1>Templates could not be loaded</h1>
        <p role="alert">{error}</p>
        <Link to="/dashboard" className="btn btn-primary">
          Back to Dashboard
        </Link>
      </section>
    );
  }

  if (!gallery) return <PageSkeleton />;

  // Already paid: its own page shows the link and the receipt. A client who
  // is just back from Stripe sees the success window first.
  if (gallery.paid && !sessionId) {
    return <Navigate to={`/websites/${businessId}`} replace />;
  }

  return (
    <TemplateGallery
      {...gallery}
      businessId={businessId}
      sessionId={sessionId}
    />
  );
}

function TemplateGallery({
  businessId, sessionId, paid, business: savedBusiness, plans, savedTheme, stripe
}) {
  const navigate = useNavigate();
  const [device, setDevice] = useState("desktop");
  const [preview, setPreview] = useState(null);
  const [selected, setSelected] = useState(null);
  const [customising, setCustomising] = useState(false);
  const { industry } = savedBusiness.companyInfo;
  const { design, changeDesign, whenSaved } = useSavedDesign(
    businessId, savedBusiness.design
  );

  const business = useMemo(
    () => ({ ...savedBusiness, design }),
    [savedBusiness, design]
  );
  const theme = useMemo(
    () => buildTheme(industry, savedTheme, design),
    [industry, savedTheme, design]
  );

  const { result, clearPayError, ...checkout } = useCheckout({
    websiteId: businessId, sessionId, beforePaying: whenSaved
  });
  const purchaseLocked = paid || Boolean(result);

  const select = (plan) => {
    setPreview(null);
    clearPayError();
    setSelected(plan);
  };

  const allFeatures = plans.at(-1).features;
  const fitting = fittingPlan(business);

  return (
    <>
      <PageHead
        title="Choose a template"
        text={`Styled for ${theme.label} with the details of ${business.companyInfo.companyName}.`}
      >
        <FlowSteps done={result ? 4 : 1} />
      </PageHead>

      {checkout.returnError && (
        <div className="alert alert-danger return-error" role="alert">
          <LuCircleAlert aria-hidden="true" />
          <span>{checkout.returnError}</span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={checkout.confirmAgain}
          >
            <LuRotateCw aria-hidden="true" /> Check Again
          </button>
        </div>
      )}

      <ThemeBar
        industry={industry}
        design={design}
        onChange={changeDesign}
        onCustomise={() => setCustomising(true)}
      />

      <div className="toolbar">
        <Segments
          label="Show the templates on"
          options={[
            ["desktop", <><LuMonitor aria-hidden="true" /> Computer</>],
            ["phone", <><LuSmartphone aria-hidden="true" /> Phone</>]
          ]}
          value={device}
          onChange={setDevice}
        />
        <Link
          to={`/business-form?id=${businessId}`}
          className="btn btn-quiet toolbar-end"
        >
          <LuPencil aria-hidden="true" /> Edit Details
        </Link>
      </div>

      {purchaseLocked ? (
        <div className="alert alert-success" role="status">
          This website has already been paid for. Its published version is
          ready in <Link to={`/websites/${businessId}`}>My Websites</Link>.
        </div>
      ) : (
        <div className="plan-grid">
          {plans.map((plan) => (
            <PlanCard
              key={plan.name}
              plan={plan}
              allFeatures={allFeatures}
              theme={theme}
              business={business}
              device={device}
              fits={plan.name === fitting}
              onPreview={() => setPreview(plan)}
              onSelect={() => select(plan)}
            />
          ))}
        </div>
      )}

      {preview && (
        <PreviewModal
          plans={plans}
          startWith={preview}
          business={business}
          theme={theme}
          onSelect={select}
          onClose={() => setPreview(null)}
        />
      )}

      {customising && (
        <ThemeStudio
          business={business}
          industry={industry}
          savedTheme={savedTheme}
          design={design}
          planName="Premium"
          plans={plans}
          isLive={false}
          onSave={async (next) => {
            changeDesign(next);
            await whenSaved();
            toast.success("Theme saved. All four templates use it now.");
          }}
          onClose={() => setCustomising(false)}
        />
      )}

      {selected && !purchaseLocked && !checkout.step && (
        <CheckoutModal
          plan={selected}
          business={business}
          theme={theme}
          stripe={stripe}
          error={checkout.payError}
          onPay={(method, mockOutcome) =>
            checkout.pay(method, selected.name, mockOutcome)}
          onClose={() => setSelected(null)}
        />
      )}

      {checkout.step && (
        <ProcessingModal
          step={checkout.step}
          companyName={business.companyInfo.companyName}
        />
      )}

      {result && (
        <SuccessModal
          {...result}
          onClose={() => navigate(`/websites/${businessId}`, { replace: true })}
        />
      )}
    </>
  );
}

function Templates() {
  const [searchParams, setSearchParams] = useSearchParams();
  const businessId = searchParams.get("id") || "";
  const sessionId = searchParams.get("session_id") || "";
  const cancelled = searchParams.get("payment") === "cancelled";

  useEffect(() => {
    if (!cancelled) return;

    toast.info("Payment cancelled. Nothing was charged.", {
      toastId: "payment-cancelled"
    });
    setSearchParams({ id: businessId }, { replace: true });
  }, [cancelled, businessId, setSearchParams]);

  if (!/^[a-f0-9]{24}$/i.test(businessId)) {
    return (
      <section className="panel empty">
        <LuLayoutTemplate className="empty-icon" aria-hidden="true" />
        <h1>Choose a website first</h1>
        <p>Templates are styled from your saved business details.</p>
        <Link to="/websites" className="btn btn-primary">
          Open My Websites
        </Link>
      </section>
    );
  }

  return (
    <TemplateLoader
      key={businessId}
      businessId={businessId}
      sessionId={sessionId}
    />
  );
}

export default Templates;
