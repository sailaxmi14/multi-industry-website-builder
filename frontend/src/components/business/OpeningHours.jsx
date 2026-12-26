import { weekDays } from "../../utils/openingHours";

const week = (days, open, close) =>
  weekDays.slice(0, days).map(([day]) => ({ day, open, close }));

const presets = [
  ["Mon to Sat, 9 am to 6 pm", week(6, "09:00", "18:00")],
  ["Every day, 11 am to 11 pm", week(7, "11:00", "23:00")],
  ["Open 24 hours", week(7, "00:00", "00:00")]
];

const isAllDay = ({ open, close }) => Boolean(open) && open === close;

const note = ({ open, close }) => {
  if (!open || !close) return "Choose both times";

  return close < open ? "Closes after midnight" : "";
};

function Times({ name, entry, onChange }) {
  if (isAllDay(entry)) {
    return (
      <span className="hours-closed">
        Open 24 hours{" "}
        <button
          type="button"
          className="btn btn-link btn-sm"
          aria-label={`Set times for ${name}`}
          onClick={() => onChange({ open: "09:00", close: "18:00" })}
        >
          Set Times
        </button>
      </span>
    );
  }

  return (
    <span className="hours-times">
      <input
        type="time"
        className="form-control"
        aria-label={`${name} opens at`}
        value={entry.open}
        onChange={(event) => onChange({ open: event.target.value })}
      />
      <span>to</span>
      <input
        type="time"
        className="form-control"
        aria-label={`${name} closes at`}
        value={entry.close}
        onChange={(event) => onChange({ close: event.target.value })}
      />
      <small>{note(entry)}</small>
    </span>
  );
}

function OpeningHours({ hours, onChange }) {
  const entryFor = (day) => hours.find((entry) => entry.day === day);

  // Kept in the order of the week
  const save = (entries) =>
    onChange(
      weekDays
        .map(([key]) => entries.find((entry) => entry.day === key))
        .filter(Boolean)
    );

  const toggle = (day) => {
    if (entryFor(day)) {
      save(hours.filter((entry) => entry.day !== day));
      return;
    }

    // A new day starts with the hours of the last one
    const { open = "09:00", close = "18:00" } = hours.at(-1) || {};

    save([...hours, { day, open, close }]);
  };

  const change = (day, times) =>
    save(hours.map((entry) =>
      entry.day === day ? { ...entry, ...times } : entry
    ));

  return (
    <>
      <div className="idea-chips" role="group" aria-label="Fill in quickly">
        <span>Fill in quickly:</span>
        {presets.map(([label, entries]) => (
          <button key={label} type="button" onClick={() => onChange(entries)}>
            {label}
          </button>
        ))}
        {hours.length > 0 && (
          <button type="button" onClick={() => onChange([])}>Clear</button>
        )}
      </div>

      <ul className="hours">
        {weekDays.map(([day, name]) => {
          const entry = entryFor(day);

          return (
            <li key={day} className={entry ? "is-open" : ""}>
              <label className="switch">
                <input
                  type="checkbox"
                  role="switch"
                  checked={Boolean(entry)}
                  onChange={() => toggle(day)}
                />
                <i aria-hidden="true" />
                {name}
              </label>

              {entry ? (
                <Times
                  name={name}
                  entry={entry}
                  onChange={(times) => change(day, times)}
                />
              ) : (
                <span className="hours-closed">
                  {hours.length ? "Closed" : "Not set"}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default OpeningHours;
