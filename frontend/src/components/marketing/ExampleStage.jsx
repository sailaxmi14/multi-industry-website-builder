import { useState } from "react";
import { LuLock } from "react-icons/lu";

import TemplateThumbnail from "../templates/TemplateThumbnail";
import { PhoneFrame } from "../ui/DeviceFrame";
import examples, { defaultExampleKey, siteAddress } from "./examples";
import IndustryTabs from "./IndustryTabs";

const PANEL = "stage-page";

// Browser window whose tabs are the four example businesses. The address and
// backdrop follow the chosen tab.
function ExampleStage({ first = defaultExampleKey }) {
  const [current, setCurrent] = useState(first);
  const example = examples.find(({ key }) => key === current);
  const { business, theme, slug } = example;

  return (
    <div className="stage" style={{ "--stage": theme.primaryColor }}>
      <span className="stage-backdrop" aria-hidden="true" />

      <div className="browser-frame stage-browser">
        <IndustryTabs
          names
          className="browser-tabs"
          value={current}
          onChange={setCurrent}
          panel={PANEL}
        />

        <div className="browser-bar">
          <span className="browser-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="browser-address">
            <LuLock aria-hidden="true" /> <span>{siteAddress(slug)}</span>
          </span>
        </div>

        <div
          id={PANEL}
          role="tabpanel"
          aria-label={`${example.name}, example website for ${example.label}`}
        >
          <TemplateThumbnail
            key={current}
            className="stage-page"
            planName="Premium"
            business={business}
            theme={theme}
          />
        </div>
      </div>

      <PhoneFrame className="stage-phone">
        <TemplateThumbnail
          key={current}
          planName="Premium"
          business={business}
          theme={theme}
          pageWidth={390}
        />
      </PhoneFrame>

    </div>
  );
}

export default ExampleStage;
