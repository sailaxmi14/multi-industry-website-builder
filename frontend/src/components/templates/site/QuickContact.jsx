import { LuPhone } from "react-icons/lu";
import { PiWhatsappLogoFill } from "react-icons/pi";

import { useSite } from "./siteContext";

// Always within reach: a WhatsApp button on wide screens and a bar with
// phone and WhatsApp links on phones. Both stay inside the preview window.
function QuickContact() {
  const { phoneUrl, whatsappUrl } = useSite().site.contact;

  const newTab = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <>
      {whatsappUrl && (
        <div className="site-float">
          <a href={whatsappUrl} aria-label="Chat on WhatsApp" {...newTab}>
            <PiWhatsappLogoFill aria-hidden="true" />
            {/* Slides out when the button is pointed at */}
            <span aria-hidden="true">Chat on WhatsApp</span>
          </a>
        </div>
      )}

      {(phoneUrl || whatsappUrl) && (
        <div className="site-bar">
          {phoneUrl && (
            <a href={phoneUrl}><LuPhone aria-hidden="true" /> Call</a>
          )}
          {whatsappUrl && (
            <a href={whatsappUrl} {...newTab}>
              <PiWhatsappLogoFill aria-hidden="true" /> WhatsApp
            </a>
          )}
        </div>
      )}
    </>
  );
}

export default QuickContact;
