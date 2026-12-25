
import { useParams } from "react-router-dom";
import { useState } from "react";

import industryThemes from "../../data/industryThemes";

import BasicTemplate from "../../components/templates/previews/BasicTemplate";
import StandardTemplate from "../../components/templates/previews/StandardTemplate";
import ProfessionalTemplate from "../../components/templates/previews/ProfessionalTemplate";
import PremiumTemplate from "../../components/templates/previews/PremiumTemplate";

function PublicWebsite() {
  const { slug } = useParams();

  const [website] = useState(() => {
    try {
      const savedWebsite = sessionStorage.getItem("publishedWebsite");
      return savedWebsite ? JSON.parse(savedWebsite) : null;
    } catch {
      return null;
    }
  });

  if (!website) {
    return (
      <div className="container text-center py-5">
        <h1>Website Not Found</h1>
        <p>
          This website has not been published yet, or its information
          is unavailable.
        </p>
      </div>
    );
  }

  if (website.slug && website.slug !== slug) {
    return (
      <div className="container text-center py-5">
        <h1>Website Not Found</h1>
        <p>The requested website address does not match.</p>
      </div>
    );
  }

  const business = website.business || website.businessData || website;
  const planId = website.planId || "basic";

  const industry = business?.companyInfo?.industry || "Healthcare";

  const theme = industryThemes[industry] || industryThemes.Other;

  const templateComponents = {
    basic: BasicTemplate,
    standard: StandardTemplate,
    professional: ProfessionalTemplate,
    premium: PremiumTemplate
  };

  const SelectedTemplate = templateComponents[planId];

  if (!SelectedTemplate) {
    return (
      <div className="container text-center py-5">
        <h1>Template Not Available</h1>
        <p>The selected website template could not be found.</p>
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
