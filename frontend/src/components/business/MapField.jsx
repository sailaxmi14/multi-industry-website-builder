import { useEffect, useState } from "react";

import {
  getGoogleMapEmbedUrl, isGoogleMapLink, normalizeMapInput
} from "../../utils/googleMaps";
import Field from "./Field";

function MapField({ value, address, onChange }) {
  // Wait for a pause in typing before reloading the map
  const [settled, setSettled] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), 600);

    return () => clearTimeout(timer);
  }, [value]);

  const link = normalizeMapInput(settled);
  const isValid = isGoogleMapLink(link);
  const mapUrl = isValid ? getGoogleMapEmbedUrl(link, address) : "";

  return (
    <>
      <Field
        label="Google Map link, embed code or address"
        required
        error={link && !isValid
          ? "This is not a Google Maps link. Paste a Google Maps link or type your address."
          : ""}
        hint="Paste a link from Google Maps, or type your full address."
      >
        <input
          type="text"
          className="form-control"
          placeholder="12 MG Road, Bengaluru 560001"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </Field>

      <div className="map-preview">
        {mapUrl ? (
          <iframe
            title="Google Map preview"
            src={mapUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <p>
            {isValid
              ? "Short links cannot be previewed until the business address is filled in under Contact Details. You can also type the address here."
              : "Your live map preview will appear here."}
          </p>
        )}
      </div>
    </>
  );
}

export default MapField;
