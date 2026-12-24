import { useEffect, useState } from "react";

function BrandingFounder({ data, onChange }) {
  const [logoPreview, setLogoPreview] = useState("");
  const [founderPreview, setFounderPreview] = useState("");

  // Logo image preview
  useEffect(() => {
    if (!data.logo) {
      setLogoPreview("");
      return;
    }

    // Existing Cloudinary image
    if (typeof data.logo === "string") {
      setLogoPreview(data.logo);
      return;
    }

    // Newly selected image
    if (data.logo instanceof File) {
      const previewURL = URL.createObjectURL(data.logo);

      setLogoPreview(previewURL);

      return () => URL.revokeObjectURL(previewURL);
    }
  }, [data.logo]);

  // Founder photo preview
  useEffect(() => {
    if (!data.founderPhoto) {
      setFounderPreview("");
      return;
    }

    // Existing Cloudinary image
    if (typeof data.founderPhoto === "string") {
      setFounderPreview(data.founderPhoto);
      return;
    }

    // Newly selected image
    if (data.founderPhoto instanceof File) {
      const previewURL = URL.createObjectURL(
        data.founderPhoto
      );

      setFounderPreview(previewURL);

      return () => URL.revokeObjectURL(previewURL);
    }
  }, [data.founderPhoto]);

  // Handle image selection
  const handleImageChange = (event, fieldName) => {
    const file = event.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PNG, JPG or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size === 0) {
      alert("Empty image files are not allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    onChange(fieldName, file);

    // Allow selecting the same image again
    event.target.value = "";
  };

  return (
    <div className="row g-4">

      {/* Company Logo */}
      <div className="col-md-6">
        <label className="form-label fw-bold">
          Company Logo
        </label>

        <input
          type="file"
          className="form-control"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) =>
            handleImageChange(event, "logo")
          }
        />

        {logoPreview && (
          <div className="mt-3">
            <p className="text-muted">
              Logo Preview
            </p>

            <img
              src={logoPreview}
              alt="Company Logo Preview"
              style={{
                width: "150px",
                height: "150px",
                objectFit: "contain",
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "5px"
              }}
            />

            <button
              type="button"
              className="btn btn-sm btn-danger d-block mt-2"
              onClick={() => onChange("logo", null)}
            >
              Remove Logo
            </button>
          </div>
        )}
      </div>

      {/* Founder Photo */}
      <div className="col-md-6">
        <label className="form-label fw-bold">
          Founder Photo
        </label>

        <input
          type="file"
          className="form-control"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) =>
            handleImageChange(event, "founderPhoto")
          }
        />

        {founderPreview && (
          <div className="mt-3">
            <p className="text-muted">
              Founder Photo Preview
            </p>

            <img
              src={founderPreview}
              alt="Founder Photo Preview"
              style={{
                width: "150px",
                height: "150px",
                objectFit: "cover",
                border: "1px solid #ddd",
                borderRadius: "8px"
              }}
            />

            <button
              type="button"
              className="btn btn-sm btn-danger d-block mt-2"
              onClick={() =>
                onChange("founderPhoto", null)
              }
            >
              Remove Photo
            </button>
          </div>
        )}
      </div>

      {/* Founder Name */}
      <div className="col-md-12">
        <label className="form-label fw-bold">
          Founder Name
        </label>

        <input
          type="text"
          className="form-control"
          placeholder="Enter founder name"
          value={data.founderName || ""}
          maxLength={100}
          onChange={(event) =>
            onChange("founderName", event.target.value)
          }
        />
      </div>

      {/* Founder Bio */}
      <div className="col-md-12">
        <label className="form-label fw-bold">
          About the Founder
        </label>

        <textarea
          className="form-control"
          rows="5"
          placeholder="Write a short biography about the founder..."
          value={data.founderBio || ""}
          maxLength={2000}
          onChange={(event) =>
            onChange("founderBio", event.target.value)
          }
        />
      </div>

    </div>
  );
}

export default BrandingFounder;