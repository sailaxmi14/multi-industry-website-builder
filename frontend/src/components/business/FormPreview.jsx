import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { LuMaximize2, LuSmartphone } from "react-icons/lu";

import { plans } from "../../data/plans";
import useSiteTheme from "../../hooks/useSiteTheme";
import { getIndustryKey } from "../../utils/businessMapper";
import { previewUrl } from "../../utils/previewUrl";
import TemplatePreview from "../templates/TemplatePreview";
import DevicePreview, { DeviceSwitch } from "../ui/DevicePreview";
import Modal from "../ui/Modal";
import Segments from "../ui/Segments";

const withPictures = (entries) =>
  entries.map((entry) => ({ ...entry, imageUrl: previewUrl(entry.imageUrl) }));

// What has been typed so far, with friendly text where something is missing
// and with the chosen files shown straight from the computer
const toPreview = (data) => ({
  ...data,
  companyInfo: {
    ...data.companyInfo,
    companyName: data.companyInfo.companyName.trim() || "Your business name",
    tagline: data.companyInfo.tagline.trim() || "Your tagline appears here"
  },
  brandingFounder: {
    ...data.brandingFounder,
    logo: previewUrl(data.brandingFounder.logo),
    founderPhoto: previewUrl(data.brandingFounder.founderPhoto)
  },
  servicesPortfolio: {
    services: withPictures(data.servicesPortfolio.services),
    portfolio: withPictures(data.servicesPortfolio.portfolio),
    gallery: data.servicesPortfolio.gallery.map((photo) => ({
      id: photo.id, url: previewUrl(photo)
    }))
  }
});

const Page = memo(function Page({ business, theme, planName, showMap }) {
  return (
    <TemplatePreview
      planName={planName}
      business={business}
      theme={theme}
      showMap={showMap}
      animated={false}
    />
  );
});

const emptyText = (
  <div className="form-preview-empty">
    <LuSmartphone aria-hidden="true" />
    <strong>Your website appears here</strong>
    <span>Choose your industry to see it grow while you type.</span>
  </div>
);

function usePreview(data) {
  // Typing stays quick: the preview catches up a moment later
  const deferred = useDeferredValue(data);
  const business = useMemo(() => toPreview(deferred), [deferred]);
  const { industry } = business.companyInfo;
  const theme = useSiteTheme(
    industry ? getIndustryKey(industry) : null,
    business.design
  );

  return { business, theme };
}

// Phone beside the form. It moves to the part of the page being edited.
export function FormPreview({ data, planName, section, saving, onExpand }) {
  const frame = useRef(null);
  const shownSection = useRef("");
  const { business, theme } = usePreview(data);

  // Moves once for each form section. A part that is still empty is not on
  // the page yet, so the preview goes there when the first words arrive.
  useEffect(() => {
    if (shownSection.current === section) return;

    const screen = frame.current?.querySelector(".device-screen");
    const target = screen?.querySelector(
      `[data-section="${section}"], [data-anchor="${section}"]`
    );

    if (!target) return;

    shownSection.current = section;

    const top = target.getBoundingClientRect().top -
      screen.getBoundingClientRect().top;
    // The preview is drawn smaller than its real size
    const scale = screen.getBoundingClientRect().width / screen.offsetWidth;

    screen.scrollTo({
      top: section === "home" ? 0 : screen.scrollTop + top / scale - 60,
      behavior: "smooth"
    });
  }, [section, business, theme]);

  return (
    <aside className="form-preview" aria-label="Live preview">
      <header>
        <strong><i className="live-dot" aria-hidden="true" /> Live preview</strong>
        <button type="button" className="btn btn-quiet btn-sm" onClick={onExpand}>
          <LuMaximize2 aria-hidden="true" /> Expand
        </button>
      </header>
      <div className="phone-frame" ref={frame}>
        {theme ? (
          <DevicePreview device="phone" label="Live preview of your website">
            <Page
              business={business}
              theme={theme}
              planName={planName}
              showMap={false}
            />
          </DevicePreview>
        ) : emptyText}
      </div>
      <p role="status">
        {saving ? "Saving these details…" : "Changes as you type"}
      </p>
    </aside>
  );
}

export function FormPreviewModal({ data, planName, onClose }) {
  const { business, theme } = usePreview(data);
  const [plan, setPlan] = useState(planName);
  const [device, setDevice] = useState(
    () => (window.innerWidth <= 600 ? "phone" : "desktop")
  );

  return (
    <Modal
      size="full"
      className="preview-window"
      label="Live preview"
      onClose={onClose}
    >
      {(close) => (
        <>
          <header className="preview-bar">
            <Segments
              label="Template"
              options={plans.map(({ name }) => [name, name])}
              value={plan}
              onChange={setPlan}
            />
            <DeviceSwitch value={device} onChange={setDevice} />
            <button type="button" className="btn btn-primary" onClick={close}>
              Back to the Form
            </button>
          </header>
          {theme ? (
            <DevicePreview device={device} label="Live preview of your website">
              <Page
                key={`${plan}-${device}`}
                business={business}
                theme={theme}
                planName={plan}
                showMap
              />
            </DevicePreview>
          ) : emptyText}
        </>
      )}
    </Modal>
  );
}
