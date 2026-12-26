import { useEffect, useMemo, useRef, useState } from "react";

import useSiteTheme from "../../hooks/useSiteTheme";
import { mapAPIToBusiness } from "../../utils/businessMapper";
import TemplateThumbnail from "../templates/TemplateThumbnail";

// A saved website drawn small. It is only drawn when it comes near the
// screen, so a long list of websites stays fast.
function SiteThumbnail({ website, pageWidth }) {
  const box = useRef(null);
  const [near, setNear] = useState(false);
  const theme = useSiteTheme(website.industry, website.design);
  const business = useMemo(() => mapAPIToBusiness(website), [website]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "300px" }
    );

    observer.observe(box.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="web-thumbnail" ref={box}>
      {near && (
        <TemplateThumbnail
          // Before a template is chosen, show what the website could become
          planName={website.selectedPlan || "Premium"}
          business={business}
          theme={theme}
          pageWidth={pageWidth}
        />
      )}
    </div>
  );
}

export default SiteThumbnail;
