import industryThemes from "../../data/industryThemes";
import suggestions from "../../data/suggestions";
import Field from "./Field";
import IdeaChips from "./IdeaChips";

const MAX_ABOUT = 3000;

function CompanyInfo({ data, onChange }) {
  const taglines = suggestions[data.industry]?.taglines || [];

  return (
    <div className="form-grid">
      <Field label="Company name" required>
        <input
          type="text"
          className="form-control"
          placeholder="Apex Hospital"
          maxLength={100}
          value={data.companyName}
          onChange={(e) => onChange("companyName", e.target.value)}
        />
      </Field>

      <Field
        label="Industry"
        required
        hint="All 4 templates take their colours, icons and pictures from this."
      >
        <select
          className="form-select"
          value={data.industry}
          onChange={(e) => onChange("industry", e.target.value)}
        >
          <option value="">Select your industry</option>
          {Object.values(industryThemes).map((industry) => (
            <option key={industry.name} value={industry.name}>
              {industry.label}
            </option>
          ))}
        </select>
      </Field>

      <div className="form-wide">
        <Field label="Tagline" required>
          <input
            type="text"
            className="form-control"
            placeholder="Trusted care, close to home"
            maxLength={200}
            value={data.tagline}
            onChange={(e) => onChange("tagline", e.target.value)}
          />
        </Field>
        {!data.tagline.trim() && (
          <IdeaChips
            label="Ideas:"
            ideas={taglines}
            onChoose={(idea) => onChange("tagline", idea)}
          />
        )}
      </div>

      <div className="form-wide">
        <Field
          label="About the Company"
          count={[data.aboutCompany.length, MAX_ABOUT]}
        >
          <textarea
            className="form-control"
            rows="6"
            placeholder="What you do, who you serve and what makes you different"
            maxLength={MAX_ABOUT}
            value={data.aboutCompany}
            onChange={(e) => onChange("aboutCompany", e.target.value)}
          />
        </Field>
      </div>
    </div>
  );
}

export default CompanyInfo;
