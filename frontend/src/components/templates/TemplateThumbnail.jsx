import { useEffect, useRef, useState } from "react";

import TemplatePreview from "./TemplatePreview";

// The real template, drawn at pageWidth and scaled down to fit its box.
// pageWidth 1200 shows the desktop layout, 390 the phone layout.
function TemplateThumbnail({
  planName, business, theme, pageWidth = 1200, className = ""
}) {
  const frame = useRef(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setScale(entry.contentRect.width / pageWidth)
    );

    observer.observe(frame.current);

    return () => observer.disconnect();
  }, [pageWidth]);

  return (
    <div
      className={`thumbnail ${className}`}
      ref={frame}
      aria-hidden="true"
      inert
    >
      <div style={{ width: pageWidth, transform: `scale(${scale})` }}>
        <TemplatePreview
          planName={planName}
          business={business}
          theme={theme}
          showMap={false}
          animated={false}
        />
      </div>
    </div>
  );
}

export default TemplateThumbnail;
