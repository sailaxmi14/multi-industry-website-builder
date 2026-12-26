import { LuImage, LuUpload } from "react-icons/lu";

import { previewUrl } from "../../utils/previewUrl";
import RequiredMark from "./RequiredMark";
import useImageDrop from "./useImageDrop";

function ImagePicker({
  label, image, fit = "cover", required = false, small = false, onChange
}) {
  const preview = previewUrl(image);
  const { over, onSelect, dropArea } = useImageDrop(([file]) => onChange(file));

  return (
    <div className={`image-picker${small ? " is-small" : ""}`}>
      <span className="field-label">
        {label}
        {required
          ? <RequiredMark />
          : <span className="field-optional"> (optional)</span>}
      </span>

      <div
        className={`image-picker-row${over ? " is-over" : ""}`}
        {...dropArea}
      >
        <span className="image-picker-preview">
          {preview
            ? <img src={preview} alt={`${label} preview`} style={{ objectFit: fit }} />
            : <LuImage aria-hidden="true" />}
        </span>

        <div>
          <label className="btn btn-outline-primary btn-sm">
            <LuUpload aria-hidden="true" /> {preview ? "Change" : "Upload"}
            <input
              type="file"
              className="visually-hidden"
              aria-label={`Upload ${label}`}
              accept="image/png,image/jpeg,image/webp"
              onChange={onSelect}
            />
          </label>

          {preview && (
            <button
              type="button"
              className="btn btn-quiet btn-sm"
              onClick={() => onChange(null)}
            >
              Remove
            </button>
          )}

          {!small && (
            <span className="field-hint">
              Or drop it here. PNG, JPG or WebP, up to 5 MB
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ImagePicker;
