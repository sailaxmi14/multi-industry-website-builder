import BrandingFounder from "./BrandingFounder";
import BusinessStats from "./BusinessStats";
import CompanyInfo from "./CompanyInfo";
import ContactDetails from "./ContactDetails";
import Extras from "./Extras";
import ReviewsTestimonials from "./ReviewsTestimonials";
import ServicesPortfolio from "./ServicesPortfolio";

// The inputs of one form section. onChange(part, field, value)
function SectionFields({ section, data, onChange }) {
  const change = (part) => (field, value) => onChange(part, field, value);
  const { industry } = data.companyInfo;

  switch (section) {
    case "company":
      return (
        <CompanyInfo data={data.companyInfo} onChange={change("companyInfo")} />
      );

    case "founder":
      return (
        <BrandingFounder
          data={data.brandingFounder}
          onChange={change("brandingFounder")}
        />
      );

    case "services":
      return (
        <ServicesPortfolio
          data={data.servicesPortfolio}
          industry={industry}
          onChange={change("servicesPortfolio")}
        />
      );

    case "stats":
      return (
        <BusinessStats
          data={data.businessStats}
          onChange={change("businessStats")}
        />
      );

    case "reviews":
      return (
        <ReviewsTestimonials
          data={data.reviewsTestimonials}
          mapLink={data.contactDetails.googleMapLink}
          address={data.contactDetails.address}
          onChange={change("reviewsTestimonials")}
          onMapChange={(value) =>
            onChange("contactDetails", "googleMapLink", value)}
        />
      );

    case "contact":
      return (
        <ContactDetails
          data={data.contactDetails}
          onChange={change("contactDetails")}
        />
      );

    default:
      return (
        <Extras
          data={data.extras}
          industry={industry}
          phone={data.contactDetails.phone}
          onChange={change("extras")}
        />
      );
  }
}

export default SectionFields;
