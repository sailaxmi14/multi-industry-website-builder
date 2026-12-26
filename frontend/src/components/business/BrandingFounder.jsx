import Field from "./Field";
import ImagePicker from "./ImagePicker";

const MAX_BIO = 2000;

function BrandingFounder({ data, onChange }) {
  return (
    <div className="form-grid">
      <p className="form-wide form-panel-text">Founder information is optional. Standard and higher plans can show these details when provided.</p>
      <ImagePicker
        label="Company logo"
        required
        image={data.logo}
        fit="contain"
        onChange={(image) => onChange("logo", image)}
      />

      <ImagePicker
        label="Founder's photo"
        image={data.founderPhoto}
        onChange={(image) => onChange("founderPhoto", image)}
      />

      <div className="form-wide">
        <Field label="Founder's name">
          <input
            type="text"
            className="form-control"
            maxLength={100}
            value={data.founderName}
            onChange={(e) => onChange("founderName", e.target.value)}
          />
        </Field>
      </div>

      <div className="form-wide">
        <Field
          label="About the Founder"
          count={[data.founderBio.length, MAX_BIO]}
        >
          <textarea
            className="form-control"
            rows="5"
            placeholder="Background, experience and role in the business"
            maxLength={MAX_BIO}
            value={data.founderBio}
            onChange={(e) => onChange("founderBio", e.target.value)}
          />
        </Field>
      </div>
    </div>
  );
}

export default BrandingFounder;

