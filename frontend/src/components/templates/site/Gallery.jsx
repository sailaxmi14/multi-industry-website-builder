import { useState } from "react";

import SafeImage from "../SafeImage";
import Lightbox from "./Lightbox";
import Section from "./Section";
import { useSite } from "./siteContext";

const SHOWN = 8;

// A mosaic of up to eight photos. Any photo opens the viewer with all of them.
function Gallery() {
  const { site } = useSite();
  const [open, setOpen] = useState(null);
  const total = site.gallery.length;

  if (!total) return null;

  const photos = site.gallery.slice(0, SHOWN);
  const hidden = total - photos.length;

  return (
    <Section id="gallery" title="Gallery">
      <div className="site-gallery" data-count={photos.length}>
        {photos.map((photo, index) => (
          <button
            type="button"
            key={photo + index}
            aria-label={`Open photo ${index + 1} of ${total}`}
            onClick={() => setOpen(index)}
          >
            <SafeImage
              src={photo}
              alt={`${site.companyName} photo ${index + 1}`}
            />
            {hidden > 0 && index === photos.length - 1 && (
              <span className="gallery-more">+{hidden} more</span>
            )}
          </button>
        ))}
      </div>

      {open !== null && (
        <Lightbox
          photos={site.gallery}
          name={site.companyName}
          start={open}
          onClose={() => setOpen(null)}
        />
      )}
    </Section>
  );
}

export default Gallery;
