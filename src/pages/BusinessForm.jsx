
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

// Convert an uploaded image into a Base64 data URL.
const convertImageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    if (!(file instanceof File)) {
      resolve(file);
      return;
    }

    if (!file.type.startsWith("image/")) {
      reject(new Error("Only image files are allowed."));
      return;
    }

    if (file.size > 1024 * 1024) {
      reject(
        new Error(
          `${file.name} is larger than 1 MB. Please choose a smaller image.`
        )
      );
      return;
    }

    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);

    reader.onerror = () => {
      reject(new Error(`Unable to read ${file.name}.`));
    };

    reader.readAsDataURL(file);
  });
};

function BusinessForm() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);

  const [businessData, setBusinessData] = useState({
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
      totalClients: "",
      yearsOfExperience: "",
      achievements: ""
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
  });

  const updateSection = (sectionName, fieldName, value) => {
    setBusinessData((previousData) => ({
      ...previousData,
      [sectionName]: {
        ...previousData[sectionName],
        [fieldName]: value
      }
    }));
  };

  // Form validation
  const validateCurrentStep = () => {
    switch (currentStep) {
      case 0:
        if (!businessData.companyInfo.companyName.trim()) {
          toast.error("Please enter your company name.");
          return false;
        }

        if (!businessData.companyInfo.industry) {
          toast.error("Please select your industry.");
          return false;
        }

        return true;

      case 1:
        if (!businessData.brandingFounder.founderName.trim()) {
          toast.error("Please enter the founder name.");
          return false;
        }

        return true;

      case 2:
        if (
          businessData.servicesPortfolio.services.length === 0
        ) {
          toast.error("Please add at least one service.");
          return false;
        }

        return true;

      case 3:
        return true;

      case 4:
        if (
          businessData.reviewsTestimonials.reviews.length === 0
        ) {
          toast.error("Please add at least one customer review.");
          return false;
        }

        return true;

      case 5: {
        const { phone, email } = businessData.contactDetails;

        if (!phone.trim()) {
          toast.error("Please enter your phone number.");
          return false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          toast.error("Please enter a valid email address.");
          return false;
        }

        return true;
      }

      default:
        return true;
    }
  };

  const nextStep = () => {
    if (!validateCurrentStep()) return;

    if (currentStep < sections.length - 1) {
      setCurrentStep((previous) => previous + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep((previous) => previous - 1);
    }
  };

  // Convert all uploaded images before saving.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateCurrentStep()) return;

    try {
      const branding = businessData.brandingFounder;
      const servicesData = businessData.servicesPortfolio;

      // Convert logo and founder photo.
      const logo = branding.logo
        ? await convertImageToBase64(branding.logo)
        : null;

      const founderPhoto = branding.founderPhoto
        ? await convertImageToBase64(branding.founderPhoto)
        : null;

      // Convert all gallery images.
      const gallery = await Promise.all(
        (servicesData.gallery || []).map(async (image, index) => {
          const file = image.file || image;

          const imageUrl =
            typeof image === "string"
              ? image
              : image.url && !image.file
                ? image.url
                : await convertImageToBase64(file);

          return {
            id: image.id || `gallery-${index}`,
            url: imageUrl,
            preview: imageUrl
          };
        })
      );

      const dataToSave = {
        ...businessData,

        brandingFounder: {
          ...branding,
          logo,
          founderPhoto
        },

        servicesPortfolio: {
          ...servicesData,
          gallery
        }
      };

      // Save the complete data in session storage.
      sessionStorage.setItem(
        "businessData",
        JSON.stringify(dataToSave)
      );

      toast.success("Business information saved successfully!");

      navigate("/templates");
    } catch (error) {
      console.error("Business save error:", error);

      toast.error(
        error.message ||
        "Unable to save business information. Please try smaller images."
      );
    }
  };

  return (
    <div className="business-form-container">

      <div className="business-form-header">
        <h2>Create Your Business Website</h2>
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
      <div className="business-form-card">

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
              Submit Business Form
            </button>
          )}

        </div>
      </div>
    </div>
  );
}

export default BusinessForm;
