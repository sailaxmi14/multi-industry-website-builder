import { useState } from "react";

// Shows the fallback (or nothing) instead of a broken image icon.
function SafeImage({ src, alt, className, fallback = null }) {
  const [failedSrc, setFailedSrc] = useState("");

  if (!src || failedSrc === src) return fallback;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailedSrc(src)}
    />
  );
}

export default SafeImage;
