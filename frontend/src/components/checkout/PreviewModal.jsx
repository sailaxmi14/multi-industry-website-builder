import { useState } from "react";
import { LuX } from "react-icons/lu";

import useMediaQuery from "../../hooks/useMediaQuery";
import { formatPrice } from "../../utils/format";
import TemplatePreview from "../templates/TemplatePreview";
import DevicePreview, { DeviceSwitch } from "../ui/DevicePreview";
import Modal from "../ui/Modal";
import Segments from "../ui/Segments";

// Full-screen preview: switch between the four templates and three screen
// sizes without going back to the list
function PreviewModal({ plans, startWith, business, theme, onSelect, onClose }) {
  const isPhone = useMediaQuery("(max-width: 600px)");
  const [name, setName] = useState(startWith.name);
  const [device, setDevice] = useState(isPhone ? "phone" : "desktop");
  const plan = plans.find((item) => item.name === name);

  return (
    <Modal
      size="full"
      className="preview-window"
      label={`${plan.name} template preview`}
      onClose={onClose}
    >
      {(close) => (
        <>
          <header className="preview-bar">
            <Segments
              label="Template"
              options={plans.map((item) => [item.name, item.name])}
              value={name}
              onChange={setName}
            />
            <strong>{formatPrice(plan.price)}</strong>
            <DeviceSwitch value={device} onChange={setDevice} />
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSelect(plan)}
            >
              <span>Select<span className="wide-only"> This Template</span></span>
            </button>
            <button
              type="button"
              className="btn btn-quiet icon-button"
              aria-label="Close preview"
              onClick={close}
            >
              <LuX aria-hidden="true" />
            </button>
          </header>

          <DevicePreview device={device} label={`${plan.name} template`}>
            <TemplatePreview
              key={`${name}-${device}`}
              planName={name}
              business={business}
              theme={theme}
            />
          </DevicePreview>
        </>
      )}
    </Modal>
  );
}

export default PreviewModal;
