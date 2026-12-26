// A row of choices where one is active.
// options: [value, label] or [value, label, count]
function Segments({ label, options, value, onChange }) {
  return (
    <div className="segments" role="group" aria-label={label}>
      {options.map(([option, text, count]) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {text}
          {count !== undefined && <small>{count}</small>}
        </button>
      ))}
    </div>
  );
}

export default Segments;
