import { LuImagePlus, LuX } from "react-icons/lu";
import { toast } from "react-toastify";

import suggestions from "../../data/suggestions";
import { isBlankEntry } from "../../utils/businessMapper";
import { previewUrl } from "../../utils/previewUrl";
import EntryFields from "./EntryFields";
import EntryList from "./EntryList";
import IdeaChips from "./IdeaChips";
import useImageDrop from "./useImageDrop";

const MAX_ENTRIES = 30;
const MAX_PHOTOS = 20;

const createEntry = () => ({ name: "", description: "", imageUrl: "" });

function GalleryPhotos({ gallery, onChange }) {
  const { over, onSelect, dropArea } = useImageDrop((files) => {
    if (gallery.length + files.length > MAX_PHOTOS) {
      toast.error(`You can add up to ${MAX_PHOTOS} gallery photos.`);
      return;
    }

    onChange([
      ...gallery,
      ...files.map((file) => ({ id: crypto.randomUUID(), file }))
    ]);
  });

  return (
    <div className="photo-grid" {...dropArea}>
      {gallery.map((photo, index) => (
        <div className="photo" key={photo.id}>
          <img src={previewUrl(photo)} alt={`Gallery ${index + 1}`} />
          <button
            type="button"
            aria-label={`Remove photo ${index + 1}`}
            onClick={() =>
              onChange(gallery.filter((other) => other.id !== photo.id))
            }
          >
            <LuX aria-hidden="true" />
          </button>
        </div>
      ))}

      {gallery.length < MAX_PHOTOS && (
        <label className={`photo-add${over ? " is-over" : ""}`}>
          <LuImagePlus aria-hidden="true" />
          {gallery.length ? "Add More" : "Add Photos"}
          <small>or drop them here</small>
          <input
            type="file"
            className="visually-hidden"
            accept="image/png,image/jpeg,image/webp"
            aria-label="Add gallery photos"
            multiple
            onChange={onSelect}
          />
        </label>
      )}
    </div>
  );
}

function ServicesPortfolio({ data, industry, onChange }) {
  const { services, portfolio, gallery } = data;

  const used = services.map(({ name }) => name.trim().toLowerCase());
  const common = suggestions[industry]?.services || [];
  const unused = common.filter(([name]) => !used.includes(name.toLowerCase()));

  const addService = (chosen) => {
    const [name, description] = common.find(([title]) => title === chosen);

    // The empty row that is there from the start is used up first
    onChange("services", [
      ...services.filter((service) => !isBlankEntry(service)),
      { ...createEntry(), id: crypto.randomUUID(), name, description }
    ]);
  };

  return (
    <>
      <section className="form-part">
        <h3>Gallery images</h3>
        <p>
          Shown on the Professional and Premium templates.
          PNG, JPG or WebP, up to 5 MB each.
        </p>
        <GalleryPhotos
          gallery={gallery}
          onChange={(photos) => onChange("gallery", photos)}
        />
      </section>

      <section className="form-part">
        <h3>Services offered</h3>
        <p>Add at least one service.</p>

        {services.length < MAX_ENTRIES && (
          <IdeaChips
            label="Common for your industry:"
            ideas={unused.map(([name]) => name)}
            onChoose={addService}
          />
        )}

        <EntryList
          noun="Service"
          items={services}
          max={MAX_ENTRIES}
          createItem={createEntry}
          onChange={(items) => onChange("services", items)}
          renderFields={(item, update) => (
            <EntryFields
              item={item}
              update={update}
              required
              titlePlaceholder="Emergency Care"
              maxDescription={500}
            />
          )}
        />
      </section>

      <section className="form-part">
        <h3>Portfolio / projects</h3>
        <p>Shown on the Professional and Premium templates.</p>

        <EntryList
          noun="Project"
          items={portfolio}
          max={MAX_ENTRIES}
          createItem={createEntry}
          onChange={(items) => onChange("portfolio", items)}
          renderFields={(item, update) => (
            <EntryFields
              item={item}
              update={update}
              titlePlaceholder="New ICU Wing"
              maxDescription={1000}
            />
          )}
        />
      </section>
    </>
  );
}

export default ServicesPortfolio;
