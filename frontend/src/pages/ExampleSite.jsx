import { useParams } from "react-router-dom";

import ExampleDock from "../components/marketing/ExampleDock";
import examples from "../components/marketing/examples";
import usePageTitle from "../hooks/usePageTitle";
import PlatformLayout from "../components/PlatformLayout";
import TemplatePreview from "../components/templates/TemplatePreview";
import { plans } from "../data/plans";
import NotFound from "./NotFound";

import "../assets/styles/marketing/examples.css";

// A complete example website at its real size, with sample details
function ExampleSite() {
  const { industry, tier } = useParams();
  const example = examples.find(({ key }) => key === industry);
  const plan = plans.find(({ key }) => key === tier);
  const found = example && plan;

  usePageTitle(found ? `${example.name}, ${plan.name} example` : "");

  if (!found) return <PlatformLayout><NotFound /></PlatformLayout>;

  return (
    <div className="example-page">
      <main>
        <TemplatePreview
          key={`${industry}-${tier}`}
          planName={plan.name}
          business={example.business}
          theme={example.theme}
          showMap
          animated
        />
      </main>
      <ExampleDock example={example} plan={plan} />
    </div>
  );
}

export default ExampleSite;
