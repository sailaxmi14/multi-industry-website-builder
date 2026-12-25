
function CompanyInfo({ data, onChange }) {
  return (
    <div className="company-info-section">
      <div className="mb-3">
        <label className="form-label">Company Name *</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter your company name"
          value={data.companyName}
          onChange={(e) =>
            onChange("companyName", e.target.value)
          }
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Company Tagline</label>
        <input
          type="text"
          className="form-control"
          placeholder="Example: Building a better future"
          value={data.tagline}
          onChange={(e) =>
            onChange("tagline", e.target.value)
          }
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Industry *</label>
        <select
          className="form-select"
          value={data.industry}
          onChange={(e) =>
            onChange("industry", e.target.value)
          }
          required
        >
          <option value="">Select your industry</option>
          <option value="Healthcare">Healthcare</option>
          <option value="IT & Software">IT & Software</option>
          <option value="Real Estate">Real Estate</option>
          <option value="Restaurant">Restaurant</option>
          <option value="Education">Education</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">About Company *</label>
        <textarea
          className="form-control"
          rows="5"
          placeholder="Write a short description about your company"
          value={data.aboutCompany}
          onChange={(e) =>
            onChange("aboutCompany", e.target.value)
          }
          required
        />
      </div>
    </div>
  );
}

export default CompanyInfo;
