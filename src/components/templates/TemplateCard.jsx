
function TemplateCard({ plan, theme, onPreview, onSelect, isSelected }) {
  return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div
        className={`card h-100 template-card ${
          isSelected ? "selected-template" : ""
        }`}
        style={{
          borderTop: `5px solid ${theme.primaryColor}`
        }}
      >
        <div className="card-body d-flex flex-column">

          <div className="text-center mb-3">
            <div className="template-icon">
              {theme.icon}
            </div>

            <h4 className="fw-bold mt-2">
              {plan.name}
            </h4>

            <span
              className="badge"
              style={{
                backgroundColor: theme.primaryColor,
                color: "#ffffff"
              }}
            >
              {theme.name}
            </span>
          </div>

          <h3
            className="text-center fw-bold mb-3"
            style={{ color: theme.primaryColor }}
          >
            ₹{plan.price.toLocaleString("en-IN")}
          </h3>

          <p className="text-muted text-center">
            {plan.description}
          </p>

          <hr />

          <h6 className="fw-bold">Included Features</h6>

          <ul className="list-unstyled template-feature-list">
            {plan.features.map((feature, index) => (
              <li key={index} className="mb-2">
                <span className="text-success me-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-3">
            <button
              type="button"
              className="btn w-100 mb-2"
              style={{
                backgroundColor: theme.primaryColor,
                color: "#ffffff"
              }}
              onClick={() => onPreview(plan)}
            >
              Preview Template
            </button>

            <button
              type="button"
              className={`btn w-100 ${
                isSelected
                  ? "btn-success"
                  : "btn-outline-primary"
              }`}
              onClick={() => onSelect(plan)}
            >
              {isSelected ? "Selected" : "Select Plan"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default TemplateCard;
