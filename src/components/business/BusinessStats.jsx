
function BusinessStats({ data, onChange }) {
  return (
    <div className="business-stats-section">

      <h4 className="mb-3">Business Statistics</h4>

      <p className="text-muted">
        Share your company's experience and achievements.
      </p>

      <div className="row g-3">

        <div className="col-md-6">
          <label className="form-label">
            Total Projects Completed
          </label>

          <input
            type="number"
            min="0"
            className="form-control"
            placeholder="Example: 150"
            value={data.totalProjects}
            onChange={(e) =>
              onChange("totalProjects", e.target.value)
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">
            Total Clients
          </label>

          <input
            type="number"
            min="0"
            className="form-control"
            placeholder="Example: 100"
            value={data.totalClients}
            onChange={(e) =>
              onChange("totalClients", e.target.value)
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">
            Years of Experience
          </label>

          <input
            type="number"
            min="0"
            className="form-control"
            placeholder="Example: 5"
            value={data.yearsOfExperience}
            onChange={(e) =>
              onChange("yearsOfExperience", e.target.value)
            }
          />
        </div>

        <div className="col-12">
          <label className="form-label">
            Achievements and Awards
          </label>

          <textarea
            className="form-control"
            rows="4"
            placeholder="Describe your company's achievements and awards"
            value={data.achievements || ""}
            onChange={(e) =>
              onChange("achievements", e.target.value)
            }
          />
        </div>

      </div>

    </div>
  );
}

export default BusinessStats;
