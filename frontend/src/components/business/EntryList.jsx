import { LuPlus, LuTrash2 } from "react-icons/lu";

// Editable rows with "Add More / Remove", used for services, projects,
// reviews and questions. renderFields receives the row and a function that
// updates it.
function EntryList({ noun, items, max, createItem, onChange, renderFields }) {
  const update = (id, changes) =>
    onChange(items.map((item) =>
      item.id === id ? { ...item, ...changes } : item
    ));

  return (
    <div className="entry-list">
      {items.map((item, index) => (
        <fieldset className="entry" key={item.id}>
          <legend>{noun} {index + 1}</legend>

          <button
            type="button"
            className="entry-remove"
            aria-label={`Remove ${noun.toLowerCase()} ${index + 1}`}
            onClick={() =>
              onChange(items.filter((other) => other.id !== item.id))
            }
          >
            <LuTrash2 aria-hidden="true" /> Remove
          </button>

          {renderFields(item, (changes) => update(item.id, changes))}
        </fieldset>
      ))}

      <button
        type="button"
        className="btn btn-outline-primary btn-sm"
        disabled={items.length >= max}
        onClick={() =>
          onChange([...items, { id: crypto.randomUUID(), ...createItem() }])
        }
      >
        <LuPlus aria-hidden="true" />{" "}
        {items.length ? `Add More ${noun}s` : `Add ${noun}`}
      </button>
    </div>
  );
}

export default EntryList;
