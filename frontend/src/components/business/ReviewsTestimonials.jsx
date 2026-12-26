import EntryList from "./EntryList";
import Field from "./Field";
import MapField from "./MapField";

const createReview = () => ({ customerName: "", reviewText: "", rating: 5 });

function ReviewFields({ item, update }) {
  return (
    <>
      <div className="form-grid">
        <Field label="Client name" optional={false}>
          <input
            type="text"
            className="form-control"
            maxLength={100}
            value={item.customerName}
            onChange={(e) => update({ customerName: e.target.value })}
          />
        </Field>

        <Field label="Rating">
          <select
            className="form-select"
            value={item.rating ?? ""}
            onChange={(e) =>
              update({ rating: e.target.value ? Number(e.target.value) : "" })
            }
          >
            <option value="">No rating</option>
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {"★".repeat(rating)} {rating} of 5
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Review" optional={false}>
        <textarea
          className="form-control"
          rows="2"
          maxLength={1000}
          value={item.reviewText}
          onChange={(e) =>
            update({ reviewText: e.target.value, comment: e.target.value })
          }
        />
      </Field>
    </>
  );
}

function ReviewsTestimonials({
  data, mapLink, address, onChange, onMapChange
}) {
  return (
    <>
      <section className="form-part">
        <h3>Client reviews</h3>
        <p>Shown on the Professional and Premium templates.</p>

        <EntryList
          noun="Review"
          items={data.reviews}
          max={50}
          createItem={createReview}
          onChange={(items) => onChange("reviews", items)}
          renderFields={(item, update) => (
            <ReviewFields item={item} update={update} />
          )}
        />
      </section>

      <section className="form-part">
        <h3>Google Map</h3>
        <p>Shown on the Standard, Professional and Premium templates.</p>
        <MapField value={mapLink} address={address} onChange={onMapChange} />
      </section>
    </>
  );
}

export default ReviewsTestimonials;
