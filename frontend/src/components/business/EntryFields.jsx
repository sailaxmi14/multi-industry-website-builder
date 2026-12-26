import Field from "./Field";
import ImagePicker from "./ImagePicker";

// Title, short description and photo, shared by services (title and
// description required) and projects
function EntryFields({
  item, update, titlePlaceholder, maxDescription, required = false
}) {
  return (
    <>
      <Field label="Title" required={required} optional={false}>
        <input
          type="text"
          className="form-control"
          placeholder={titlePlaceholder}
          maxLength={100}
          value={item.name}
          onChange={(e) => update({ name: e.target.value })}
        />
      </Field>

      <Field label="Short description" required={required} optional={false}>
        <textarea
          className="form-control"
          rows="2"
          maxLength={maxDescription}
          value={item.description}
          onChange={(e) => update({ description: e.target.value })}
        />
      </Field>

      <ImagePicker
        small
        label="Photo"
        image={item.imageUrl}
        onChange={(image) => update({ imageUrl: image || "" })}
      />
    </>
  );
}

export default EntryFields;
