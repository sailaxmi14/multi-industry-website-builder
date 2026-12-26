import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  LuArrowLeft, LuArrowRight, LuCheck, LuCircleAlert, LuLoaderCircle,
  LuRotateCw, LuSparkles, LuUndo2
} from "react-icons/lu";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

import DiscardModal from "../components/business/DiscardModal";
import { FormPreview, FormPreviewModal } from "../components/business/FormPreview";
import SectionFields from "../components/business/SectionFields";
import SectionTabs from "../components/business/SectionTabs";
import FlowSteps from "../components/dashboard/FlowSteps";
import PageHead from "../components/dashboard/PageHead";
import PageSkeleton from "../components/dashboard/PageSkeleton";
import { useAuth } from "../context/AuthContext";
import { formSections, LAST_REQUIRED } from "../data/formSections";
import useMediaQuery from "../hooks/useMediaQuery";
import { refreshResources, updateResource } from "../hooks/useResource";
import {
  createBusiness, deleteBusinessDraft, getBusinessById, getBusinessDraft,
  saveBusinessDraft, updateBusiness
} from "../services/businessService";
import { uploadFormImages } from "../services/imageUploads";
import {
  getIndustryName, mapAPIToBusiness, mapBusinessToAPI
} from "../utils/businessMapper";
import { clearDraft, getDraft, saveDraft } from "../utils/formDrafts";
import { validateSection } from "../utils/validateBusiness";

import "../assets/styles/dashboard/form.css";

const emptyForm = (industry = "") => ({
  companyInfo: { companyName: "", tagline: "", industry, aboutCompany: "" },

  brandingFounder: {
    logo: null, founderName: "", founderPhoto: null, founderBio: ""
  },

  servicesPortfolio: {
    services: [{ id: "first-service", name: "", description: "", imageUrl: "" }],
    portfolio: [],
    gallery: []
  },

  businessStats: { totalProjects: "", totalClients: "" },

  reviewsTestimonials: { reviews: [] },

  contactDetails: {
    phone: "",
    email: "",
    address: "",
    website: "",
    googleMapLink: "",
    socialLinks: { instagram: "", facebook: "", linkedin: "" }
  },

  extras: { whatsapp: "", openingHours: [], faqs: [] }
});

const mergeFormData = (base, saved) => {
  const merged = { ...base };

  for (const [key, value] of Object.entries(saved || {})) {
    const original = base[key];

    merged[key] =
      original &&
      value &&
      typeof original === "object" &&
      typeof value === "object" &&
      !Array.isArray(original) &&
      !Array.isArray(value)
        ? mergeFormData(original, value)
        : value;
  }

  return merged;
};

// ?industry=restaurant, sent by the welcome pop-up and the example websites
const chosenIndustry = (key) => {
  try {
    return key ? getIndustryName(key) : "";
  } catch {
    return "";
  }
};

// Keeps the list of websites right without loading it again
const rememberWebsite = (website) => {
  updateResource("/website", (saved) => ({
    ...saved,
    websites: saved.websites.some(({ id }) => id === website.id)
      ? saved.websites.map((site) => (site.id === website.id ? website : site))
      : [website, ...saved.websites]
  }));
  refreshResources("/website");
};

function BusinessForm() {
  const [params] = useSearchParams();
  const { user } = useAuth();
  // Raised to start again after the changes were discarded
  const [attempt, setAttempt] = useState(0);
  const id = params.get("id") ?? null;
  const draftKey = `${user.id}:${id ?? "create"}`;

  return (
    <ProfileEditor
      key={`${draftKey}:${attempt}`}
      id={id}
      draftKey={draftKey}
      startSection={params.get("section")}
      startIndustry={chosenIndustry(params.get("industry"))}
      onRestart={() => setAttempt((count) => count + 1)}
    />
  );
}

function ProfileEditor({
  id, draftKey, startSection, startIndustry, onRestart
}) {
  const navigate = useNavigate();
  const isWide = useMediaQuery("(min-width: 900px)");

  // What the client typed here before moving to another page, if anything
  const [draft, setDraft] = useState(() => getDraft(draftKey));
  const [changed, setChanged] = useState(Boolean(draft));
  const [draftReady, setDraftReady] = useState(Boolean(draft));
  const [draftStatus, setDraftStatus] = useState("");
  // Furthest section reached. When editing, every section is open.
  const [reached, setReached] = useState(
    draft?.reached ?? (id ? formSections.length - 1 : 0)
  );
  const [currentStep, setCurrentStep] = useState(() => {
    const asked = formSections.findIndex(({ key }) => key === startSection);

    return asked >= 0 && asked <= reached ? asked : draft?.currentStep ?? 0;
  });
  const [businessData, setBusinessData] = useState(
    () => draft?.businessData ?? emptyForm(startIndustry)
  );
  const [planName, setPlanName] = useState("Premium");
  const [loading, setLoading] = useState(id !== null && !draft);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [dialog, setDialog] = useState("");
  const busy = useRef(false);
  const active = useRef(true);
  const layout = useRef(null);
  const hasLocalChanges = useRef(Boolean(draft));
  const draftTimer = useRef(null);
  const draftInFlight = useRef(false);
  const draftRequest = useRef(null);
  const queuedDraft = useRef(null);
  const latestDraftVersion = useRef(0);
  const persistDraftRef = useRef(null);

  useEffect(() => {
    active.current = true;
    let cancelled = false;

    async function load() {
      try {
        if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid website ID.");

        const { website } = await getBusinessById(id);

        if (cancelled) return;

        const saved = mapAPIToBusiness(website);

        // A kept draft stays as it was typed, but its theme may have been
        // changed on another page since
        if (!hasLocalChanges.current) setBusinessData(saved);

        if (hasLocalChanges.current) {
          setBusinessData((typed) =>
            typed.companyInfo.industry === saved.companyInfo.industry
              ? { ...typed, design: saved.design }
              : typed
          );
        }
        if (website.selectedPlan) setPlanName(website.selectedPlan);
      } catch (err) {
        if (!cancelled && !hasLocalChanges.current) {
          setLoadError(err.message || "Unable to load profile.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (id !== null) load();

    return () => {
      cancelled = true;
      active.current = false;
    };
  }, [id]);

  useEffect(() => {
    let cancelled = false;

    async function restoreDraft() {
      if (draft) {
        setDraftReady(true);
        return;
      }

      try {
        const result = await getBusinessDraft();
        const saved = result.draft?.data;

        if (
          !cancelled &&
          !hasLocalChanges.current &&
          saved &&
          (saved.websiteId || null) === (id || null) &&
          saved.businessData
        ) {
          setBusinessData(
            mergeFormData(emptyForm(startIndustry), saved.businessData)
          );
          setCurrentStep(
            Number.isInteger(saved.currentStep)
              ? Math.max(0, Math.min(saved.currentStep, formSections.length - 1))
              : 0
          );
          setReached(
            Number.isInteger(saved.reached)
              ? Math.max(0, Math.min(saved.reached, formSections.length - 1))
              : 0
          );
          hasLocalChanges.current = true;
          setChanged(true);
          setDraft(saved);
        }
      } catch (err) {
        if (!cancelled && err.status !== 404) {
          setDraftStatus("error");
        }
      } finally {
        if (!cancelled) setDraftReady(true);
      }
    }

    restoreDraft();

    return () => {
      cancelled = true;
    };
  }, [draft, id, startIndustry]);

  useEffect(() => {
    if (changed) saveDraft(draftKey, { businessData, currentStep, reached });
  }, [changed, draftKey, businessData, currentStep, reached]);

  const persistDraft = async (item) => {
    if (draftInFlight.current) {
      queuedDraft.current = item;
      return draftRequest.current;
    }

    draftInFlight.current = true;
    draftRequest.current = (async () => {
      let next = item;

      while (next && active.current) {
        queuedDraft.current = null;
        setDraftStatus("saving");

        try {
          const businessWithUploadedImages =
            await uploadFormImages(next.snapshot.businessData);

          await saveBusinessDraft({
            ...next.snapshot,
            businessData: businessWithUploadedImages
          });

          if (
            active.current &&
            next.version === latestDraftVersion.current &&
            !queuedDraft.current
          ) {
            setDraftStatus("saved");
          }
        } catch {
          if (active.current && !queuedDraft.current) {
            setDraftStatus("error");
          }
        }

        next = queuedDraft.current;
      }
    })();

    try {
      await draftRequest.current;
    } finally {
      draftInFlight.current = false;
      draftRequest.current = null;
    }
  };
  persistDraftRef.current = persistDraft;

  useEffect(() => {
    if (!changed || !draftReady || saving) return undefined;

    const version = ++latestDraftVersion.current;
    const snapshot = {
      businessData,
      currentStep,
      reached,
      websiteId: id || null
    };

    clearTimeout(draftTimer.current);
    draftTimer.current = setTimeout(() => {
      persistDraftRef.current({ snapshot, version });
    }, 1000);

    return () => clearTimeout(draftTimer.current);
  }, [businessData, changed, currentStep, draftReady, id, reached, saving]);

  const change = (part, field, value) => {
    hasLocalChanges.current = true;
    setError("");
    setDraft(true);
    setChanged(true);
    setBusinessData((previous) => ({
      ...previous,
      [part]: { ...previous[part], [field]: value },
      // Another industry starts again with its own colours, as on the server
      ...(field === "industry" && { design: {} })
    }));
  };

  // Draws the change first, so the page is long enough to scroll to the top
  // of the form, where the section title and any message are shown.
  const showFromTop = (update) => {
    flushSync(update);
    layout.current?.scrollIntoView({ block: "start" });
  };

  const goTo = (step, message = "") => showFromTop(() => {
    setError(message);
    setCurrentStep(step);
    setReached((previous) => Math.max(previous, step));
  });

  const nextStep = () => {
    const message = validateSection(currentStep, businessData);

    if (message) goTo(currentStep, message);
    else goTo(currentStep + 1);
  };

  const handleSubmit = async () => {
    if (busy.current) return;

    for (let step = 0; step < formSections.length; step++) {
      const message = validateSection(step, businessData);

      if (message) {
        goTo(step, message);
        return;
      }
    }

    busy.current = true;
    setSaving(true);
    setError("");
    clearTimeout(draftTimer.current);
    queuedDraft.current = null;

    try {
      if (draftRequest.current) await draftRequest.current;

      const ready = await uploadFormImages(businessData);

      if (!active.current) return;

      const payload = mapBusinessToAPI(ready);

      // Cleared before sending, so leaving now and coming back cannot save
      // the same website twice. It is put back below if saving fails.
      clearDraft(draftKey);

      const result = id
        ? await updateBusiness(id, payload)
        : await createBusiness(payload);

      if (!result.success || !result.website?.id) {
        throw new Error("Save could not be confirmed. Check your dashboard before retrying.");
      }

      rememberWebsite(result.website);
      setDraft(false);

      toast.success(!id
        ? "Business details saved. Now choose a template."
        : result.website.isPublished
          ? "Saved. Your live website is updated."
          : "Business details saved.");

      if (!active.current) return;

      navigate(
        id ? `/websites/${id}` : `/templates?id=${result.website.id}`,
        { replace: true }
      );
    } catch (err) {
      if (changed && !getDraft(draftKey)) {
        saveDraft(draftKey, { businessData, currentStep, reached });
        setDraft(true);
      }

      if (!active.current) return;

      const details = err.errors
        ?.map(({ field, message }) => [field, message].filter(Boolean).join(": "))
        .join(" ");

      showFromTop(() =>
        setError(details || err.message || "Unable to save the profile.")
      );
    } finally {
      busy.current = false;
      if (active.current) setSaving(false);
    }
  };

  if (loading) return <PageSkeleton rows={1} />;

  if (loadError) {
    return (
      <section className="panel empty">
        <h1>These details could not be opened</h1>
        <p role="alert">{loadError}</p>
        <Link to="/websites" className="btn btn-primary">
          Open My Websites
        </Link>
      </section>
    );
  }

  const section = formSections[currentStep];
  const canSave = Boolean(id) || currentStep >= LAST_REQUIRED;
  const isLastStep = currentStep === formSections.length - 1;

  return (
    <>
      <PageHead
        title={id ? "Edit Details" : "Business Form"}
        text={id
          ? "Open any section, change it and save."
          : "Six short sections. You can edit everything again after publishing."}
      >
        {!id && <FlowSteps done={0} />}
      </PageHead>

      {draft && (
        <p className="draft-note">
          <span>
            Your form is saved to your account as you work.
          </span>
          <button
            type="button"
            className="btn btn-quiet btn-sm"
            onClick={() => setDialog("discard")}
          >
            <LuUndo2 aria-hidden="true" />{" "}
            {id ? "Discard Changes" : "Clear the Form"}
          </button>
        </p>
      )}

      {changed && (
        <div className={`draft-status draft-status-${draftStatus}`} aria-live="polite">
          {draftStatus === "saving" && (
            <><LuLoaderCircle aria-hidden="true" /> Saving…</>
          )}
          {draftStatus === "saved" && (
            <><LuCheck aria-hidden="true" /> Saved successfully</>
          )}
          {draftStatus === "error" && (
            <>
              <LuCircleAlert aria-hidden="true" />
              <span>Unable to save</span>
              <button
                type="button"
                className="btn btn-quiet btn-sm"
                onClick={() => {
                  const version = ++latestDraftVersion.current;
                  persistDraftRef.current({
                    version,
                    snapshot: {
                      businessData,
                      currentStep,
                      reached,
                      websiteId: id || null
                    }
                  });
                }}
              >
                <LuRotateCw aria-hidden="true" /> Retry
              </button>
            </>
          )}
        </div>
      )}

      <div className="form-layout" ref={layout}>
        <SectionTabs
          current={currentStep}
          reached={reached}
          editing={Boolean(id)}
          disabled={saving}
          onOpen={goTo}
        />

        <fieldset disabled={saving} className="panel form-panel">
          <h2>{section.name}</h2>
          {section.optional && (
            <p className="form-panel-text">
              Not needed to publish. Whatever you fill in appears on your
              website, with every template.
            </p>
          )}

          {error && (
            <div className="alert alert-danger" role="alert">{error}</div>
          )}

          <SectionFields
            section={section.key}
            data={businessData}
            onChange={change}
          />

          <div className="form-actions">
            {currentStep > 0 && (
              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={() => goTo(currentStep - 1)}
              >
                <LuArrowLeft aria-hidden="true" /> Back
              </button>
            )}

            {!isWide && (
              <button
                type="button"
                className="btn preview-button"
                aria-label="Live Preview"
                onClick={() => setDialog("preview")}
              >
                <i className="live-dot" aria-hidden="true" /> Preview
              </button>
            )}

            {!isLastStep && (
              <button
                type="button"
                className={`btn ${canSave ? "btn-outline-primary" : "btn-primary"}`}
                onClick={nextStep}
              >
                {!id && currentStep === LAST_REQUIRED
                  ? <><LuSparkles aria-hidden="true" /> Add Extras</>
                  : <>Next <LuArrowRight aria-hidden="true" /></>}
              </button>
            )}

            {canSave && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSubmit}
              >
                {saving
                  ? "Saving…"
                  : id ? "Save Changes" : "Save & Choose Template"}
              </button>
            )}
          </div>
        </fieldset>

        {isWide && (
          <FormPreview
            data={businessData}
            planName={planName}
            section={section.view}
            saving={saving}
            onExpand={() => setDialog("preview")}
          />
        )}
      </div>

      {dialog === "preview" && (
        <FormPreviewModal
          data={businessData}
          planName={planName}
          onClose={() => setDialog("")}
        />
      )}

      {dialog === "discard" && (
        <DiscardModal
          isNew={!id}
          onDiscard={async () => {
            try {
              await deleteBusinessDraft();
              clearDraft(draftKey);
              onRestart();
            } catch (err) {
              setDraftStatus("error");
              toast.error(err.message || "Unable to clear the saved draft.");
            }
          }}
          onClose={() => setDialog("")}
        />
      )}
    </>
  );
}

export default BusinessForm;
