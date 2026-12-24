import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../services/api";

import {
  getBusinessById
} from "../services/businessService";

import {
  mapAPIToBusiness
} from "../utils/businessMapper";

import pricingPlans from "../data/pricingPlans";
import industryThemes from "../data/industryThemes";

import TemplateCard from
  "../components/templates/TemplateCard";

import TemplatePreview from
  "../components/templates/TemplatePreview";

import "../assets/styles/templates/templates.css";

// Format Indian currency
const formatPrice = (amount) => {
  return "₹" + Number(amount).toLocaleString("en-IN");
};

// Website preview popup
function PreviewWindow({
  plan,
  theme,
  business,
  onClose
}) {
  const modal = useRef(null);

  useEffect(() => {
    const element = modal.current;
    const previousOverflow = document.body.style.overflow;

    element.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={modal}
      className="site-plan-preview"
      aria-label={`${plan.name} website preview`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <TemplatePreview
        plan={plan}
        theme={theme}
        business={business}
        onClose={onClose}
      />
    </dialog>
  );
}

// Payment success and published website
function PublishedWebsite({ website, payment: initialPayment }) {
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const id = website.id;
  const fresh = Boolean(initialPayment?.transactionId);
  const payment = fresh ? initialPayment : receipt;

  useEffect(() => {
    if (fresh || !id) return;
    const controller = new AbortController();
    const { signal } = controller;

    async function loadReceipt() {
      try {
        const { data } = await api.get("/orders/website/" + id, { signal });
        if (signal.aborted) return;
        const saved = data.payment;
        if (!data.success || saved?.paymentStatus !== "Success" ||
            !saved.transactionId || !Number.isFinite(saved.amount)) {
          setError("The payment receipt is incomplete.");
          return;
        }
        setReceipt(saved);
      } catch (err) {
        if (!signal.aborted) {
          setError(err.response?.data?.message || "Could not load payment details.");
        }
      }
    }

    loadReceipt();
    return () => controller.abort();
  }, [id, fresh, retry]);

  const publicUrl =
    website.slug && website.isPublished
      ? `${window.location.origin}/site/${encodeURIComponent(
          website.slug
        )}`
      : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);

      toast.success("Website link copied successfully!");
    } catch {
      toast.error("Please copy the website link manually.");
    }
  };

  return (
    <div className="container py-5">
      <div
        className="card shadow border-0 mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <div className="card-body text-center p-5">

          <div className="display-3 text-success mb-3">
            ✓
          </div>

          <h2 className="text-success fw-bold">
            {initialPayment
              ? "Simulated Payment Successful!"
              : "Payment Already Completed"}
          </h2>

          <h4 className="mt-4">
            {website.companyName}
          </h4>

          <p>
            <strong>Selected Plan: </strong>
            {website.selectedPlan}
          </p>

      {!payment && (error || !id ? (
        <div className="alert alert-warning" role="alert">
          {error || "Missing website ID."} No further payment is needed.
          {id && <button type="button" className="btn btn-link" onClick={() => {
            setError("");
            setRetry(n => n + 1);
          }}>Retry receipt</button>}
        </div>
      ) : <p role="status">Loading payment details…</p>)}
          {payment && (
            <>
              <h3 className="text-primary">
                {formatPrice(payment.amount)}
              </h3>

              <p className="text-break">
                <strong>Transaction ID: </strong>
                {payment.transactionId}
              </p>

              <p className="text-muted">
                This is a simulated payment.
                No real money was collected.
              </p>
            </>
          )}

          {publicUrl ? (
            <>
              <div className="alert alert-success mt-4">
                Your website has been published successfully!
              </div>

              <p className="fw-bold">
                Your Website URL
              </p>

              <a
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-break"
              >
                {publicUrl}
              </a>

              <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">

                <a
                  href={publicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success"
                >
                  View Website
                </a>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={copyLink}
                >
                  Copy Link
                </button>

              </div>
            </>
          ) : (
            <p>
              Your website has not been published yet.
            </p>
          )}

          <Link
            to="/dashboard"
            className="btn btn-outline-secondary mt-4"
          >
            Back to Dashboard
          </Link>

        </div>
      </div>
    </div>
  );
}

// Main templates page
function Templates() {
  const [searchParams] = useSearchParams();

  const businessId = searchParams.get("id");

  if (
    !businessId ||
    !/^[a-fA-F0-9]{24}$/.test(businessId)
  ) {
    return (
      <div className="container text-center py-5">

        <h2>Choose a Business First</h2>

        <p className="text-muted">
          Please select a business profile from your dashboard.
        </p>

        <Link
          to="/dashboard"
          className="btn btn-primary me-2"
        >
          Dashboard
        </Link>

        <Link
          to="/business-form"
          className="btn btn-outline-primary"
        >
          Create Website
        </Link>

      </div>
    );
  }

  return (
    <PlanPicker
      key={businessId}
      businessId={businessId}
    />
  );
}

function PlanPicker({ businessId }) {
  const [business, setBusiness] = useState(null);
  const [theme, setTheme] = useState(null);
  const [plans, setPlans] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [previewPlan, setPreviewPlan] = useState(null);

  const [showCheckout, setShowCheckout] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  const paymentLock = useRef(false);
  const checkoutDialog = useRef(null);

  // Retrieve business details from MongoDB
  useEffect(() => {
    let active = true;

    const fetchBusinessDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getBusinessById(businessId);

        if (!response.success || !response.website) {
          throw new Error("Business profile not found.");
        }

        const website = response.website;

        if (!active) return;

        // Prevent duplicate payment
        if (website.isPaid) {
          setPaymentResult({
            website
          });

          return;
        }

        // Convert backend data into frontend format
        const mappedBusiness = mapAPIToBusiness(website);

        const industry =
          mappedBusiness.companyInfo.industry;

        const frontendTheme = industryThemes[industry];

        if (!frontendTheme) {
          throw new Error(
            "Selected industry theme is unavailable."
          );
        }

        // Retrieve pricing and industry theme
        const [pricingResponse, themeResponse] =
          await Promise.all([
            api.get("/pricing"),

            api.get(
              `/themes/${encodeURIComponent(
                website.industry
              )}`
            )
          ]);

        const backendPlans = pricingResponse.data.plans;

        const backendTheme = themeResponse.data.theme;

        if (!Array.isArray(backendPlans)) {
          throw new Error("Unable to retrieve pricing plans.");
        }

        if (!backendTheme) {
          throw new Error("Unable to retrieve industry theme.");
        }

        // Combine frontend design with backend pricing
        const updatedPlans = pricingPlans.map(
          (frontendPlan) => {
            const backendPlan = backendPlans.find(
              (plan) => plan.name === frontendPlan.name
            );

            if (
              !backendPlan ||
              !Number.isFinite(backendPlan.price) ||
              !Array.isArray(backendPlan.features)
            ) {
              throw new Error(
                "Pricing information is incomplete."
              );
            }

            return {
              ...frontendPlan,
              ...backendPlan,
              id: frontendPlan.id
            };
          }
        );

        // Combine frontend and backend theme information
        const updatedTheme = {
          ...frontendTheme,
          ...backendTheme,
          name: industry
        };

        if (active) {
          setBusiness(mappedBusiness);
          setTheme(updatedTheme);
          setPlans(updatedPlans);
        }

      } catch (error) {
        if (active) {
          setError(
            error.response?.data?.message ||
            error.message ||
            "Unable to retrieve business information."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchBusinessDetails();

    return () => {
      active = false;
    };
  }, [businessId]);

  // Open checkout popup
  useEffect(() => {
    if (
      showCheckout &&
      checkoutDialog.current &&
      !checkoutDialog.current.open
    ) {
      checkoutDialog.current.showModal();
    }
  }, [showCheckout]);

  // Select pricing plan
  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);

    toast.success(`${plan.name} plan selected.`);
  };

  // Open payment confirmation
  const handleCheckout = () => {
    if (!selectedPlan) {
      toast.error("Please select a pricing plan.");
      return;
    }

    setShowCheckout(true);
  };

  // Complete simulated payment using backend API
  const handleMockPayment = async () => {
    if (paymentLock.current || !selectedPlan) {
      return;
    }

    paymentLock.current = true;
    setProcessing(true);

    try {
      const response = await api.post(
        "/orders/checkout",
        {
          businessProfileId: businessId,
          planName: selectedPlan.name
        }
      );

      const result = response.data;

      if (
        !result.success ||
        result.payment?.paymentStatus !== "Success" ||
        !result.website?.isPaid ||
        !result.website?.isPublished ||
        !result.website?.slug
      ) {
        throw new Error(
          "Payment confirmation was unsuccessful."
        );
      }

      setPaymentResult(result);

      toast.success(
        "Payment successful and website published!"
      );

    } catch (error) {
      const status = error.response?.status;

      // Verify payment status before allowing another attempt
      if (!status || status === 409 || status >= 500) {
        try {
          const response =
            await getBusinessById(businessId);

          if (response.website?.isPaid) {
            setPaymentResult({
              website: response.website
            });

            return;
          }
        } catch {
          setError(
            "Unable to confirm payment status. Please check your dashboard."
          );

          return;
        }
      }

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Unable to complete payment."
      );

    } finally {
      setProcessing(false);
      setShowCheckout(false);

      paymentLock.current = false;
    }
  };

  // Payment success page
  if (paymentResult) {
    return (
      <PublishedWebsite
        key={businessId}
        website={paymentResult.website}
        payment={paymentResult.payment}
      />
    );
  }

  // Loading state
  if (loading) {
    return (
      <div className="container text-center py-5">

        <div
          className="spinner-border text-primary"
          role="status"
        >
          <span className="visually-hidden">
            Loading...
          </span>
        </div>

        <p className="mt-3">
          Loading your business and templates...
        </p>

      </div>
    );
  }

  // Error state
  if (error || !business || !theme) {
    return (
      <div className="container text-center py-5">

        <div className="alert alert-danger">
          {error || "Business information is unavailable."}
        </div>

        <Link
          to="/dashboard"
          className="btn btn-primary"
        >
          Back to Dashboard
        </Link>

      </div>
    );
  }

  return (
    <div className="container py-5">

      {/* Responsive template card and preview styles */}
      <style>
        {`
          .site-plan-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 20px;
            align-items: stretch;
          }

          .site-plan-grid > * {
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0;
            margin: 0 !important;
          }

          .site-plan-grid .template-card {
            width: 100%;
            height: 100%;
            border-radius: 15px;
            background: #ffffff;
            transition: transform 0.25s ease,
                        box-shadow 0.25s ease;
          }

          .site-plan-grid .template-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.12);
          }

          .site-plan-grid .selected-template {
            box-shadow: 0 0 0 3px #198754;
          }

          .site-plan-grid .template-icon {
            font-size: 36px;
            margin-bottom: 10px;
          }

          .site-plan-grid h3 {
            white-space: nowrap;
            font-size: 28px;
          }

          .site-plan-grid h4 {
            font-size: 21px;
          }

          .site-plan-grid .template-feature-list li {
            display: flex;
            align-items: flex-start;
            font-size: 15px;
          }

          .site-plan-grid .card-body {
            padding: 20px;
          }

          .site-plan-preview {
            margin: auto;
            padding: 0;
            width: min(96vw, 1400px);
            max-width: 96vw;
            max-height: 92dvh;
            border: none;
            border-radius: 15px;
            overflow: hidden;
          }

          .site-plan-preview::backdrop {
            background: rgba(0,0,0,0.7);
          }

          .site-plan-preview .template-preview-modal {
            display: flex;
            flex-direction: column;
            max-height: 92dvh;
          }

          .site-plan-preview .template-preview-content {
            min-height: 0;
            overflow-y: auto;
            overscroll-behavior: contain;
          }

          .checkout-dialog {
            width: min(480px, 92vw);
            margin: auto;
            border: none;
            border-radius: 15px;
            padding: 30px;
          }

          .checkout-dialog::backdrop {
            background: rgba(0,0,0,0.65);
          }

          @media (max-width: 1199px) {
            .site-plan-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (max-width: 639px) {
            .site-plan-grid {
              grid-template-columns: 1fr;
            }

            .site-plan-grid .card-body {
              padding: 16px;
            }
          }
        `}
      </style>

      {/* Page Header */}
      <div className="text-center mb-4">

        <h1 className="fw-bold">
          Choose Your Website Template
        </h1>

        <p className="text-muted">
          Preview and select the perfect website package
          for your business.
        </p>

      </div>

      {/* Saved Business Information */}
      <div className="card shadow-sm border-0 mb-4">

        <div className="card-body text-center p-4">

          {business.brandingFounder.logo && (
            <img
              src={business.brandingFounder.logo}
              alt="Company logo"
              className="mb-3"
              style={{
                width: "100px",
                height: "100px",
                objectFit: "contain"
              }}
            />
          )}

          <h3 className="fw-bold">
            {business.companyInfo.companyName}
          </h3>

          <p className="text-muted">
            {business.companyInfo.tagline}
          </p>

          <p>
            <strong>Industry: </strong>
            {business.companyInfo.industry}
          </p>

          <Link
            to={`/business-form?id=${businessId}`}
            className="btn btn-outline-primary btn-sm"
          >
            Edit Business Details
          </Link>

        </div>

      </div>

      {/* Industry Theme Banner */}
      <div
        className="text-center rounded p-4 mb-5"
        style={{
          background:
            theme.heroGradient || theme.primaryColor,
          color: "#ffffff"
        }}
      >

        <h2>
          {theme.icon} {theme.name}
        </h2>

        <h4>{theme.heroTitle}</h4>

        <p className="mb-0">
          {theme.heroDescription}
        </p>

      </div>

      {/* Four Pricing Templates */}
      <div className="site-plan-grid">

        {plans.map((plan) => (
          <TemplateCard
            key={plan.id}
            plan={plan}
            theme={theme}
            isSelected={selectedPlan?.id === plan.id}
            onPreview={() => setPreviewPlan(plan)}
            onSelect={() => handleSelectPlan(plan)}
          />
        ))}

      </div>

      {/* Selected Pricing Plan */}
      {selectedPlan && (
        <div className="card shadow-sm mt-4">

          <div className="card-body text-center p-4">

            <h4 className="fw-bold">
              {selectedPlan.name} Plan Selected
            </h4>

            <h3 className="my-3 text-primary">
              {formatPrice(selectedPlan.price)}
            </h3>

            <button
              type="button"
              className="btn btn-primary m-1"
              onClick={handleCheckout}
            >
              Continue to Checkout
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary m-1"
              onClick={() => setSelectedPlan(null)}
            >
              Cancel
            </button>

          </div>

        </div>
      )}

      {/* Website Preview Popup */}
      {previewPlan && (
        <PreviewWindow
          plan={previewPlan}
          theme={theme}
          business={business}
          onClose={() => setPreviewPlan(null)}
        />
      )}

      {/* Payment Confirmation Popup */}
      {showCheckout && selectedPlan && (
        <dialog
          ref={checkoutDialog}
          className="checkout-dialog shadow-lg"
          onCancel={(event) => {
            event.preventDefault();

            if (!processing) {
              setShowCheckout(false);
            }
          }}
        >

          <h3 className="fw-bold">
            Confirm Checkout
          </h3>

          <hr />

          <p>
            <strong>Business: </strong>
            {business.companyInfo.companyName}
          </p>

          <p>
            <strong>Industry: </strong>
            {business.companyInfo.industry}
          </p>

          <p>
            <strong>Selected Plan: </strong>
            {selectedPlan.name}
          </p>

          <h3 className="text-primary my-3">
            {formatPrice(selectedPlan.price)}
          </h3>

          <div className="alert alert-warning">
            This is a simulated payment.
            No real money will be collected.
            Your website will be published after confirmation.
          </div>

          <button
            type="button"
            className="btn btn-primary w-100"
            onClick={handleMockPayment}
            disabled={processing}
          >
            {processing
              ? "Processing Payment..."
              : "Confirm Demo Checkout"}
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary w-100 mt-2"
            disabled={processing}
            onClick={() => setShowCheckout(false)}
          >
            Cancel
          </button>

        </dialog>
      )}

    </div>
  );
}

export default Templates;