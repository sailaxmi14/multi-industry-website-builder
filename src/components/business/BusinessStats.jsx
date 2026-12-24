function BusinessStats({ data, onChange }) {

  // Validate non-negative whole numbers
  const handleNumberChange = (fieldName, value) => {
    if (value === "") {
      onChange(fieldName, "");
      return;
    }

    if (!/^\d+$/.test(value)) {
      return;
    }

    if (!Number.isSafeInteger(Number(value))) {
      return;
    }

    onChange(fieldName, value);
  };

  return (
    <div className="business-stats-section">

      <h4 className="mb-3">
        Business Statistics
      </h4>

      <p className="text-muted">
        Share your completed projects and total number
        of clients served.
      </p>

      <div className="row g-3">

        {/* Total Projects */}
        <div className="col-md-6">

          <label
            htmlFor="totalProjects"
            className="form-label"
          >
            Total Projects Completed
            <span className="text-danger"> *</span>
          </label>

          <input
            id="totalProjects"
            type="text"
            inputMode="numeric"
            pattern="[0-9]+"
            className="form-control"
            placeholder="Example: 150"
            value={data.totalProjects ?? ""}
            onChange={(e) =>
              handleNumberChange(
                "totalProjects",
                e.target.value
              )
            }
            required
          />

          <small className="text-muted">
            Enter zero or a positive whole number.
          </small>

        </div>

        {/* Total Clients */}
        <div className="col-md-6">

          <label
            htmlFor="totalClients"
            className="form-label"
          >
            Total Clients Served
            <span className="text-danger"> *</span>
          </label>

          <input
            id="totalClients"
            type="text"
            inputMode="numeric"
            pattern="[0-9]+"
            className="form-control"
            placeholder="Example: 1000"
            value={data.totalClients ?? ""}
            onChange={(e) =>
              handleNumberChange(
                "totalClients",
                e.target.value
              )
            }
            required
          />

          <small className="text-muted">
            Enter zero or a positive whole number.
          </small>

        </div>

      </div>

    </div>
  );
}

export default BusinessStats;