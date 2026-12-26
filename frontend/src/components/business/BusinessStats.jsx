import Field from "./Field";

const counters = [
  ["totalProjects", "Total Projects Completed", "150"],
  ["totalClients", "Total Clients Served", "1000"]
];

function BusinessStats({ data, onChange }) {
  // Accept digits only, so negative or decimal values cannot be entered
  const handleChange = (field, value) => {
    if (/^\d*$/.test(value) && Number.isSafeInteger(Number(value))) {
      onChange(field, value);
    }
  };

  return (
    <>
      <div className="form-grid">
        {counters.map(([field, label, placeholder]) => (
          <Field
            key={field}
            label={label}
            required
            hint="A whole number, zero or more"
          >
            <input
              type="text"
              inputMode="numeric"
              className="form-control"
              placeholder={placeholder}
              value={data[field]}
              onChange={(e) => handleChange(field, e.target.value)}
            />
          </Field>
        ))}
      </div>

      <div className="stat-preview" aria-hidden="true">
        {counters.map(([field, label]) => (
          <div key={field}>
            <strong>{Number(data[field] || 0).toLocaleString("en-IN")}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export default BusinessStats;
