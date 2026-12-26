import { useState } from "react";
import { LuUpload } from "react-icons/lu";

import { imageProblem, previewUrl } from "../../utils/previewUrl";

// The opening photo: the client's own one, or the photo of the industry.
// Problems are shown right here, because a notification would stay behind the
// open window.
function PhotoField({ photo, industryPhoto, onChange }) {
  const [problem, setProblem] = useState("");
  const [over, setOver] = useState(false);

  const choose = ([file]) => {
    if (!file) return;

    const text = imageProblem(file);

    setProblem(text);
    if (!text) onChange(file);
  };

  return (
    <div
      className={`photo-field${over ? " is-over" : ""}`}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        choose([...event.dataTransfer.files]);
      }}
    >
      <figure>
        <img
          src={previewUrl(photo) || industryPhoto}
          alt={photo ? "Your opening photo" : "Opening photo of the theme"}
        />
        <figcaption>{photo ? "Your photo" : "Photo of the theme"}</figcaption>
      </figure>

      <div className="photo-field-actions">
        <label className="btn btn-outline-primary btn-sm">
          <LuUpload aria-hidden="true" />
          {photo ? "Change Photo" : "Upload Photo"}
          <input
            type="file"
            className="visually-hidden"
            aria-label="Upload an opening photo"
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => {
              choose([...event.target.files]);
              // Allow choosing the same file again
              event.target.value = "";
            }}
          />
        </label>

        {photo && (
          <button
            type="button"
            className="btn btn-quiet btn-sm"
            onClick={() => {
              setProblem("");
              onChange(undefined);
            }}
          >
            Remove
          </button>
        )}
      </div>

      {problem && <p className="field-error" role="alert">{problem}</p>}
      <p className="field-hint">
        A wide photo looks best. JPG, PNG or WebP, up to 5 MB.
      </p>
    </div>
  );
}

export default PhotoField;
