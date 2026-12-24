import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getPublicWebsite } from "../../services/publicService";

import {
  mapAPIToBusiness
} from "../../utils/businessMapper";

import industryThemes from "../../data/industryThemes";

import BasicTemplate from
  "../../components/templates/previews/BasicTemplate.jsx";

import StandardTemplate from
  "../../components/templates/previews/StandardTemplate.jsx";

import ProfessionalTemplate from
  "../../components/templates/previews/ProfessionalTemplate.jsx";

import PremiumTemplate from
  "../../components/templates/previews/PremiumTemplate.jsx";

import "../../assets/styles/templates/templates.css";

const templateComponents = {
  Basic: BasicTemplate,
  Standard: StandardTemplate,
  Professional: ProfessionalTemplate,
  Premium: PremiumTemplate
};

function PublicWebsite() {
  const { slug } = useParams();

  const [business, setBusiness] = useState(null);
  const [theme, setTheme] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchWebsite = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublicWebsite(slug);

        if (
          !response.success ||
          !response.website ||
          !response.theme
        ) {
          throw new Error("Website information is unavailable.");
        }

        const website = response.website;

        const mappedBusiness = mapAPIToBusiness(website);

        const industry =
          mappedBusiness.companyInfo.industry;

        const frontendTheme = industryThemes[industry];

        if (!frontendTheme) {
          throw new Error("Industry theme is unavailable.");
        }

        if (
          !Object.hasOwn(
            templateComponents,
            website.selectedPlan
          )
        ) {
          throw new Error("Website template is unavailable.");
        }

        // Combine frontend styling and backend theme data
        const combinedTheme = {
          ...frontendTheme,
          ...response.theme,
          name: industry
        };

        if (active) {
          setBusiness(mappedBusiness);
          setTheme(combinedTheme);
          setSelectedPlan(website.selectedPlan);
        }
      } catch (error) {
        if (active) {
          setError(
            error.message || "Unable to load website."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchWebsite();

    return () => {
      active = false;
    };
  }, [slug]);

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
          Loading website...
        </p>

      </div>
    );
  }

  // Error state
  if (error || !business || !theme) {
    return (
      <div className="container text-center py-5">

        <h2>Website Unavailable</h2>

        <p className="text-muted">
          {error || "Website information is unavailable."}
        </p>

      </div>
    );
  }

  // Choose the purchased template
  const SelectedTemplate =
    templateComponents[selectedPlan];

  if (typeof SelectedTemplate !== "function") {
    return (
      <div className="container text-center py-5">
        <h2>Template Not Available</h2>
        <p>Unable to load the selected template.</p>
      </div>
    );
  }

  return (
    <SelectedTemplate
      business={business}
      theme={theme}
    />
  );
}

export default PublicWebsite;