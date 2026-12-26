import { memo, useDeferredValue, useMemo, useRef, useState } from "react";
import {
  LuLoaderCircle, LuPalette, LuRotateCcw, LuTriangleAlert, LuX
} from "react-icons/lu";

import { uploadPhoto } from "../../services/imageUploads";
import { previewUrl } from "../../utils/previewUrl";
import { buildTheme, colorShift } from "../../utils/theme";
import TemplatePreview from "../templates/TemplatePreview";
import DevicePreview, { DeviceSwitch } from "../ui/DevicePreview";
import Modal from "../ui/Modal";
import Segments from "../ui/Segments";
import StudioSettings from "./StudioSettings";

import "../../assets/styles/dashboard/design.css";

const fields = [
  "primaryColor", "accentColor", "font", "corners", "bannerImageUrl"
];

// Only the fields that are set, the way they are saved
const onlySet = (design) =>
  Object.fromEntries(
    fields.filter((field) => design?.[field])
      .map((field) => [field, design[field]])
  );

const isSame = (first, second) =>
  fields.every((field) => first[field] === second[field]);

// Drawn again only when the theme itself is new, so sliders stay smooth
const Page = memo(function Page({ business, theme, planName }) {
  return (
    <TemplatePreview
      planName={planName}
      business={business}
      theme={theme}
      animated={false}
    />
  );
});

function StudioPreview({ business, theme, planName, plans = [], screen }) {
  const [plan, setPlan] = useState(planName);
  const [device, setDevice] = useState(
    () => (window.innerWidth <= 760 ? "phone" : "desktop")
  );

  return (
    <div className="studio-preview" ref={screen}>
      <div className="studio-bar">
        {plans.length > 1 ? (
          <Segments
            label="Template"
            options={plans.map(({ name }) => [name, name])}
            value={plan}
            onChange={setPlan}
          />
        ) : <strong>{plan} template</strong>}
        <DeviceSwitch value={device} onChange={setDevice} />
      </div>

      <DevicePreview device={device} label="Live preview of your website">
        <Page
          key={`${plan}-${device}`}
          business={business}
          theme={theme}
          planName={plan}
        />
      </DevicePreview>
    </div>
  );
}

function LeaveModal({ onLeave, onClose }) {
  return (
    <Modal
      icon={<LuPalette aria-hidden="true" />}
      tone="is-amber"
      title="Leave without saving?"
      text="Your changes to the theme are not saved. Your website keeps the look it has now."
      onClose={onClose}
      actions={(close) => (
        <>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={close}
          >
            Keep Editing
          </button>
          <button type="button" className="btn btn-danger" onClick={onLeave}>
            Leave Without Saving
          </button>
        </>
      )}
    />
  );
}

// Choose a ready-made theme or change colours, fonts, corners and the opening
// photo, next to the real website.
//
//   business, industry: the saved details and the industry name
//   savedTheme: the industry theme from the API, or undefined
//   design: the client's own look that is saved now
//   planName, plans: the template to show, and the list to switch between
//   isLive: the website is open to visitors
//   onSave(design): saves it and returns a promise. The studio closes when it
//     is done, and shows the message of the error when it is not.
function ThemeStudio({
  business, industry, savedTheme, design, planName = "Premium", plans,
  saving = false, isLive = false, onSave, onClose
}) {
  const saved = useMemo(() => onlySet(design), [design]);
  const [draft, setDraft] = useState(saved);
  const [progress, setProgress] = useState("");
  const [problem, setProblem] = useState("");
  const [leaving, setLeaving] = useState(false);
  const preview = useRef(null);

  const isChanged = !isSame(draft, saved);
  const isBusy = saving || Boolean(progress);

  // Picking stays quick: the preview catches up a moment later
  const shown = useDeferredValue(draft);
  const theme = useMemo(
    () => buildTheme(industry, savedTheme, {
      ...shown, bannerImageUrl: previewUrl(shown.bannerImageUrl)
    }),
    [industry, savedTheme, shown]
  );

  const correction = (field) => ({
    shift: colorShift(shown[field], theme[field]), used: theme[field]
  });

  const change = (next) => {
    // A new opening photo is at the top of the page, so show it
    if (next.bannerImageUrl !== draft.bannerImageUrl) {
      preview.current?.querySelector(".device-screen")?.scrollTo({ top: 0 });
    }

    setProblem("");
    setDraft(onlySet(next));
  };

  const save = async (close) => {
    setProblem("");

    try {
      const next = { ...draft };

      if (next.bannerImageUrl instanceof File) {
        setProgress("Uploading Photo…");
        next.bannerImageUrl = await uploadPhoto(next.bannerImageUrl);
      }

      setProgress("Saving…");
      await onSave(next);
      close();
    } catch (error) {
      setProgress("");
      setProblem(
        error.message || "Your theme could not be saved. Please try again."
      );
    }
  };

  // Escape, a click outside and the back button of a phone ask first when
  // something would be lost. Pop-ups inside the preview are left alone.
  const isStudio = ({ target }) =>
    target.closest("dialog")?.classList.contains("studio");

  const guard = {
    onKeyDownCapture: (event) => {
      if (event.key !== "Escape" || !isChanged || !isStudio(event)) return;

      event.preventDefault();
      if (!isBusy) setLeaving(true);
    },
    onMouseDownCapture: (event) => {
      if (!isChanged || !event.target.classList.contains("studio")) return;

      event.stopPropagation();
      if (!isBusy) setLeaving(true);
    },
    onCancelCapture: (event) => {
      if (!isChanged || !event.target.classList.contains("studio")) return;

      event.stopPropagation();
      event.preventDefault();
      if (!isBusy) setLeaving(true);
    }
  };

  return (
    <>
      <div {...guard}>
        <Modal
          size="full"
          className="studio"
          label="Customise Theme"
          locked={isBusy}
          onClose={onClose}
        >
          {(close) => {
            const leave = isChanged ? () => setLeaving(true) : close;

            return (
              <>
                <header className="studio-head">
                  <span className="modal-icon">
                    <LuPalette aria-hidden="true" />
                  </span>
                  <div>
                    <h2>Customise Theme</h2>
                    <p>{business.companyInfo.companyName}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-quiet icon-button"
                    aria-label="Close"
                    disabled={isBusy}
                    onClick={leave}
                  >
                    <LuX aria-hidden="true" />
                  </button>
                </header>

                <div className="studio-main">
                  <fieldset className="studio-settings" disabled={isBusy}>
                    <legend className="visually-hidden">Theme settings</legend>
                    <StudioSettings
                      design={draft}
                      corrections={{
                        primaryColor: correction("primaryColor"),
                        accentColor: correction("accentColor")
                      }}
                      industry={industry}
                      savedTheme={savedTheme}
                      companyName={business.companyInfo.companyName}
                      onChange={change}
                    />
                  </fieldset>

                  <StudioPreview
                    screen={preview}
                    business={business}
                    theme={theme}
                    planName={planName}
                    plans={plans}
                  />
                </div>

                {problem && (
                  <p className="studio-problem" role="alert">
                    <LuTriangleAlert aria-hidden="true" /> {problem}
                  </p>
                )}

                <footer className="studio-foot">
                  <button
                    type="button"
                    className="btn btn-quiet"
                    disabled={isBusy || isSame(draft, {})}
                    onClick={() => change({})}
                  >
                    <LuRotateCcw aria-hidden="true" />
                    <span className="studio-long">Use {industry} Theme</span>
                    <span className="studio-short">Reset</span>
                  </button>

                  {isLive && (
                    <p>Your website is live. Saving updates it at once.</p>
                  )}

                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    disabled={isBusy}
                    onClick={leave}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={isBusy || !isChanged}
                    onClick={() => save(close)}
                  >
                    {isBusy && (
                      <LuLoaderCircle className="is-spinning" aria-hidden="true" />
                    )}
                    {isBusy ? progress || "Saving…" : "Save Theme"}
                  </button>
                </footer>
              </>
            );
          }}
        </Modal>
      </div>

      {leaving && (
        <LeaveModal
          onLeave={onClose}
          onClose={() => setLeaving(false)}
        />
      )}
    </>
  );
}

export default ThemeStudio;
