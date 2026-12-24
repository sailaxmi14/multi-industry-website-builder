import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import "../assets/styles/business-form.css";

import CompanyInfo from "../components/business/CompanyInfo";
import BrandingFounder from "../components/business/BrandingFounder";
import ServicesPortfolio from "../components/business/ServicesPortfolio";
import BusinessStats from "../components/business/BusinessStats";
import ReviewsTestimonials from "../components/business/ReviewsTestimonials";
import ContactDetails from "../components/business/ContactDetails";

const sections = [
  "Company Information",
  "Branding & Founder",
  "Services & Portfolio",
  "Business Statistics",
  "Reviews & Testimonials",
  "Contact Details"
];

import {
  createBusiness, getBusinessById, updateBusiness
} from "../services/businessService";
import { uploadBusinessImages } from "../services/uploadService";
import { mapAPIToBusiness, mapBusinessToAPI } from "../utils/businessMapper";

function emptyForm() {
  return {
    companyInfo: {
      companyName: "",
      tagline: "",
      industry: "",
      aboutCompany: ""
    },

    brandingFounder: {
      logo: null,
      founderName: "",
      founderPhoto: null,
      founderBio: ""
    },

    servicesPortfolio: {
      services: [],
      portfolio: [],
      gallery: []
    },

    businessStats: {
      totalProjects: "",
      totalClients: ""
    },

    reviewsTestimonials: {
      reviews: []
    },

    contactDetails: {
      phone: "",
      email: "",
      address: "",
      website: "",
      googleMapLink: "",
      socialLinks: {
        instagram: "",
        facebook: "",
        linkedin: ""
      }
    }

  };
}

function validCount(value) {
  return /^\d+$/.test(String(value)) && Number.isSafeInteger(Number(value));
}

function validUrl(value, map = false) {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password) return false;
    if (!map) return true;
    if (url.port) return false;
    if (url.hostname === "maps.google.com") return true;
    if (url.hostname === "maps.app.goo.gl") return url.pathname.length > 1;
    return ["google.com", "www.google.com"].includes(url.hostname)
      && /^\/maps(?:\/|$)/.test(url.pathname);
  } catch {
    return false;
  }
}

function validate(step, data) {
  const { companyInfo: company, brandingFounder: founder,
    servicesPortfolio: work, businessStats: stats,
    reviewsTestimonials: feedback, contactDetails: contact } = data;

  switch (step) {
    case 0:
      if (!company.companyName.trim() || company.companyName.trim().length > 100)
        return "Enter a company name of up to 100 characters.";
      if (!company.tagline.trim() || company.tagline.trim().length > 200)
        return "Enter a tagline of up to 200 characters.";
      if (!company.industry) return "Choose an industry.";
      if (!company.aboutCompany.trim() || company.aboutCompany.trim().length > 3000)
        return "Enter a company description of up to 3,000 characters.";
      break;
    case 1:
      if (!founder.logo || !founder.founderPhoto)
        return "Choose a logo and a founder photo.";
      if (!founder.founderBio.trim() || founder.founderBio.trim().length > 2000)
        return "Enter a founder biography of up to 2,000 characters.";
      break;
    case 2:
      if (!work.services.length) return "Click Add Service to save at least one service.";
      if (work.services.length > 30 || work.portfolio.length > 30 || work.gallery.length > 20)
        return "Use up to 30 services, 30 projects and 20 gallery images.";
      if ([...work.services, ...work.portfolio].some(item =>
        !item.name?.trim() || !item.description?.trim()))
        return "Each service and project needs a name and description.";
      break;
    case 3:
      if (!validCount(stats.totalProjects) || !validCount(stats.totalClients))
        return "Enter both statistics as whole numbers, including zero.";
      break;
    case 4:
      if (feedback.reviews.length > 50) return "Add up to 50 reviews.";
      if (feedback.reviews.some(r => !r.customerName?.trim() || !r.reviewText?.trim()))
        return "Each review needs a customer name and comment.";
      break;
    case 5:
      if (!/^\+?\d{10,15}$/.test(contact.phone.trim())) return "Check the phone number.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) return "Check the email address.";
      if (!contact.address.trim()) return "Enter the business address.";
      if (!validUrl(contact.googleMapLink, true)) return "Enter a Google Maps link or use the business address.";
      if ([contact.website, ...Object.values(contact.socialLinks || {})]
        .some(value => value?.trim() && !validUrl(value)))
        return "Website and social links must use HTTPS.";
      break;
  }
  return "";
}

// Keep successful uploads for retries while this form remains open.
async function uploadNewFiles(data, cache) {
  const { logo, founderPhoto } = data.brandingFounder;
  const gallery = data.servicesPortfolio.gallery;
  const pending = file => file instanceof File && !cache.has(file);
  const files = gallery.map(item => item.file).filter(pending);
  const newLogo = pending(logo) ? logo : null;
  const newPhoto = pending(founderPhoto) ? founderPhoto : null;

  for (let i = 0; i < files.length || (i === 0 && (newLogo || newPhoto)); i += 5) {
    const batch = files.slice(i, i + 5);
    const images = await uploadBusinessImages({
      logo: i === 0 ? newLogo : null,
      founderPhoto: i === 0 ? newPhoto : null,
      gallery: batch
    });
    if (i === 0 && newLogo && images.logoUrl) cache.set(newLogo, images.logoUrl);
    if (i === 0 && newPhoto && images.founderPhotoUrl) cache.set(newPhoto, images.founderPhotoUrl);
    batch.forEach((file, index) => {
      if (images.galleryImages?.[index]) cache.set(file, images.galleryImages[index]);
    });
  }

  function resolveImage(value) {
    if (!(value instanceof File)) return value;
    if (!cache.has(value)) throw new Error("An image did not upload. Please retry.");
    return cache.get(value);
  }

  return {
    ...data,
    brandingFounder: {
      ...data.brandingFounder,
      logo: resolveImage(logo),
      founderPhoto: resolveImage(founderPhoto)
    },
    servicesPortfolio: {
      ...data.servicesPortfolio,
      gallery: gallery.map(item => item.file
        ? { id: item.id, url: resolveImage(item.file) }
        : item)
    }
  };
}

function BusinessForm() {
  const [params] = useSearchParams();
  const id = params.get("id") ?? null;
  return <ProfileEditor key={id ?? "create"} id={id} />;
}

function ProfileEditor({ id }) {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [businessData, setBusinessData] = useState(emptyForm);
  const [loading, setLoading] = useState(id !== null);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const busy = useRef(false);
  const uploads = useRef(new WeakMap());
  const active = useRef(true);

  useEffect(() => {
    active.current = true;
    let cancelled = false;
    async function load() {
      try {
        if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid website ID.");
        const result = await getBusinessById(id);
        if (!cancelled) setBusinessData(mapAPIToBusiness(result.website));
      } catch (err) {
        if (!cancelled) setLoadError(err.message || "Unable to load profile.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    if (id !== null) load();
    return () => { cancelled = true; active.current = false; };
  }, [id]);

  const updateSection = (section, field, value) => {
    setError("");
    setBusinessData(previous => ({
      ...previous,
      [section]: { ...previous[section], [field]: value }
    }));
  };

  const previousStep = () => {
    setError("");
    setCurrentStep(step => Math.max(0, step - 1));
  };

  const nextStep = () => {
    const message = validate(currentStep, businessData);
    setError(message);
    if (!message) setCurrentStep(step => Math.min(step + 1, sections.length - 1));
  };

  const handleSubmit = async () => {
    if (busy.current) return;
    for (let i = 0; i < sections.length; i++) {
      const message = validate(i, businessData);
      if (message) {
        setCurrentStep(i);
        setError(message);
        return;
      }
    }
    busy.current = true;
    setSaving(true);
    setError("");
    try {
      const ready = await uploadNewFiles(businessData, uploads.current);
      if (!active.current) return;
      const payload = mapBusinessToAPI(ready);
      const result = id
        ? await updateBusiness(id, payload)
        : await createBusiness(payload);
      if (!active.current) return;
      if (!result.success || !result.website?.id) {
        throw new Error("Save could not be confirmed. Check your dashboard before retrying.");
      }
      toast.success(id ? "Business profile updated." : "Business profile created.");
      navigate(id ? "/dashboard" : "/templates?id=" + result.website.id, { replace: true });
    } catch (err) {
      if (!active.current) return;
      const details = err.errors?.map(issue => [issue.field, issue.message].filter(Boolean).join(": ")).join(" ");
      setError(details || err.message || "Unable to save the profile.");
    } finally {
      busy.current = false;
      if (active.current) setSaving(false);
    }
  };

  if (loading) return <p className="container py-5">Loading your business profile…</p>;
  if (loadError) return (
    <div className="container py-5">
      <p role="alert">{loadError}</p>
      <Link to="/dashboard">Back to dashboard</Link>
    </div>
  );

  return (
    <div className="business-form-container">

      <div className="business-form-header">
        <h2>{id ? "Edit Business Details" : "Create Your Business Website"}</h2>
        <p>
          Complete the six sections to build your business profile.
        </p>
      </div>

      {/* Progress */}
      <div className="form-progress">
        <div className="progress-info">
          <span>
            Step {currentStep + 1} of {sections.length}
          </span>

          <span>
            {Math.round(
              ((currentStep + 1) / sections.length) * 100
            )}%
          </span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${
                ((currentStep + 1) / sections.length) * 100
              }%`
            }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="form-steps">
        {sections.map((section, index) => (
          <div
            key={section}
            className={`form-step ${
              currentStep === index ? "active" : ""
            } ${currentStep > index ? "completed" : ""}`}
          >
            <span className="step-number">
              {index + 1}
            </span>

            <span className="step-name">
              {section}
            </span>
          </div>
        ))}
      </div>

      {/* Form content */}
      <fieldset disabled={saving} className="business-form-card border-0">

        <h3>{sections[currentStep]}</h3>

        {currentStep === 0 && (
          <CompanyInfo
            data={businessData.companyInfo}
            onChange={(field, value) =>
              updateSection("companyInfo", field, value)
            }
          />
        )}

        {currentStep === 1 && (
          <BrandingFounder
            data={businessData.brandingFounder}
            onChange={(field, value) =>
              updateSection("brandingFounder", field, value)
            }
          />
        )}

        {currentStep === 2 && (
          <ServicesPortfolio
            data={businessData.servicesPortfolio}
            onChange={(field, value) =>
              updateSection("servicesPortfolio", field, value)
            }
          />
        )}

        {currentStep === 3 && (
          <BusinessStats
            data={businessData.businessStats}
            onChange={(field, value) =>
              updateSection("businessStats", field, value)
            }
          />
        )}

        {currentStep === 4 && (
          <ReviewsTestimonials
            data={businessData.reviewsTestimonials}
            onChange={(field, value) =>
              updateSection("reviewsTestimonials", field, value)
            }
          />
        )}

        {currentStep === 5 && (
          <ContactDetails
            data={businessData.contactDetails}
            onChange={(field, value) =>
              updateSection("contactDetails", field, value)
            }
          />
        )}

        {error && <div className="alert alert-danger mt-3" role="alert">{error}</div>}
        {/* Navigation */}
        <div className="form-navigation">

          <button
            type="button"
            className="btn btn-secondary"
            onClick={previousStep}
            disabled={currentStep === 0}
          >
            Previous
          </button>

          {currentStep < sections.length - 1 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={nextStep}
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-success"
              onClick={handleSubmit}
            >
              {saving ? "Saving…" : id ? "Save Changes" : "Save and Choose Template"}
            </button>
          )}

        </div>
      </fieldset>
    </div>
  );
}

export default BusinessForm;
