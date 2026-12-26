import { useEffect, useRef, useState } from "react";

import TemplateThumbnail from "../templates/TemplateThumbnail";

const NO_MOVE = { offset: 0, height: 0 };

// Distance from the top of the page in the template's own pixels
const topWithin = (page, target) => {
  let top = 0;

  for (let node = target; node && node !== page; node = node.offsetParent) {
    top += node.offsetTop;
  }

  return top;
};

// A live website in a fixed window. The page behind the window slides to the
// chosen section, or to its end when section is "end".
function PanningPreview({
  example, planName, section = "home", pageWidth, className = ""
}) {
  const frame = useRef(null);
  const [place, setPlace] = useState(NO_MOVE);

  useEffect(() => {
    // Kept here because the last measurement can arrive after the preview is gone
    const view = frame.current;
    const page = view.querySelector(".thumbnail > div");

    const measure = () => {
      const scale = view.clientWidth / page.offsetWidth;
      const height = page.offsetHeight * scale;
      const last = Math.max(0, height - view.clientHeight);
      const target = page.querySelector(
        `[data-section="${section}"], [data-anchor="${section}"]`
      );

      const offset = section === "end"
        ? last
        : section === "home" || !target
          ? 0
          : Math.min(last, topWithin(page, target) * scale);

      setPlace({ offset, height });
    };

    // The page grows while its pictures load
    const observer = new ResizeObserver(measure);

    observer.observe(page);
    observer.observe(view);

    return () => observer.disconnect();
  }, [section, planName, example]);

  return (
    <div ref={frame} className={`panning ${className}`} aria-hidden="true">
      <div
        className="panning-page"
        style={{
          height: place.height || "100%",
          transform: `translateY(${-place.offset}px)`,
          "--distance": place.offset
        }}
      >
        <TemplateThumbnail
          planName={planName}
          business={example.business}
          theme={example.theme}
          pageWidth={pageWidth}
        />
      </div>
    </div>
  );
}

export default PanningPreview;
