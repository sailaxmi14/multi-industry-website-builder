import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp"
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_GALLERY_IMAGES = 20;
const MAX_SERVICES = 30;
const MAX_PROJECTS = 30;

// Display existing and newly selected gallery images
function GalleryPreview({ image }) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (image.file instanceof File) {
      const previewURL = URL.createObjectURL(image.file);

      setPreview(previewURL);

      return () => URL.revokeObjectURL(previewURL);
    }

    setPreview(image.url || image.preview || "");
  }, [image]);

  if (!preview) return null;

  return (
    <img
      src={preview}
      alt="Business gallery"
      className="img-fluid rounded"
      style={{
        height: "160px",
        width: "100%",
        objectFit: "cover"
      }}
    />
  );
}

function ServicesPortfolio({ data, onChange }) {
  const [serviceName, setServiceName] = useState("");

  const [serviceDescription, setServiceDescription] =
    useState("");

  const [projectName, setProjectName] = useState("");

  const [projectDescription, setProjectDescription] =
    useState("");

  const services = data.services || [];
  const portfolio = data.portfolio || [];
  const gallery = data.gallery || [];

  // Add service
  const addService = () => {
    if (!serviceName.trim()) {
      toast.error("Please enter a service name.");
      return;
    }

    if (!serviceDescription.trim()) {
      toast.error("Please enter a service description.");
      return;
    }

    if (services.length >= MAX_SERVICES) {
      toast.error("Maximum 30 services are allowed.");
      return;
    }

    const newService = {
      id: crypto.randomUUID(),
      name: serviceName.trim(),
      description: serviceDescription.trim()
    };

    onChange("services", [...services, newService]);

    setServiceName("");
    setServiceDescription("");
  };

  // Remove service
  const removeService = (id) => {
    onChange(
      "services",
      services.filter((service) => service.id !== id)
    );
  };

  // Add portfolio project
  const addProject = () => {
    if (!projectName.trim()) {
      toast.error("Please enter a project name.");
      return;
    }

    if (!projectDescription.trim()) {
      toast.error("Please enter a project description.");
      return;
    }

    if (portfolio.length >= MAX_PROJECTS) {
      toast.error("Maximum 30 projects are allowed.");
      return;
    }

    const newProject = {
      id: crypto.randomUUID(),
      name: projectName.trim(),
      description: projectDescription.trim()
    };

    onChange("portfolio", [...portfolio, newProject]);

    setProjectName("");
    setProjectDescription("");
  };

  // Remove portfolio project
  const removeProject = (id) => {
    onChange(
      "portfolio",
      portfolio.filter((project) => project.id !== id)
    );
  };

  // Handle gallery image selection
  const handleGalleryUpload = (event) => {
    const files = Array.from(event.target.files || []);

    event.target.value = "";

    if (files.length === 0) return;

    if (gallery.length + files.length > MAX_GALLERY_IMAGES) {
      toast.error(
        "Maximum 20 gallery images are allowed."
      );
      return;
    }

    for (const file of files) {
      if (!allowedTypes.includes(file.type)) {
        toast.error(
          "Only JPG, JPEG, PNG and WebP images are allowed."
        );
        return;
      }

      if (file.size === 0) {
        toast.error("Empty image files are not allowed.");
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        toast.error(
          `${file.name} exceeds the 5 MB size limit.`
        );
        return;
      }
    }

    const newImages = files.map((file) => ({
      id: crypto.randomUUID(),
      file
    }));

    onChange("gallery", [...gallery, ...newImages]);
  };

  // Remove gallery image
  const removeGalleryImage = (id) => {
    onChange(
      "gallery",
      gallery.filter((image) => image.id !== id)
    );
  };

  return (
    <div className="services-portfolio-section">

      {/* Services */}
      <h4 className="mb-3">Our Services</h4>

      <div className="mb-3">
        <label
          htmlFor="serviceName"
          className="form-label"
        >
          Service Name
        </label>

        <input
          id="serviceName"
          type="text"
          className="form-control"
          placeholder="Example: Web Development"
          value={serviceName}
          maxLength={100}
          onChange={(e) =>
            setServiceName(e.target.value)
          }
        />
      </div>

      <div className="mb-3">
        <label
          htmlFor="serviceDescription"
          className="form-label"
        >
          Service Description
        </label>

        <textarea
          id="serviceDescription"
          className="form-control"
          rows="3"
          placeholder="Describe your service"
          value={serviceDescription}
          maxLength={500}
          onChange={(e) =>
            setServiceDescription(e.target.value)
          }
        />
      </div>

      <button
        type="button"
        className="btn btn-primary mb-4"
        onClick={addService}
        disabled={services.length >= MAX_SERVICES}
      >
        + Add Service
      </button>

      <div className="added-items">
        {services.map((service) => (
          <div
            className="card p-3 mb-2"
            key={service.id}
          >
            <h6>{service.name}</h6>

            <p>{service.description}</p>

            <button
              type="button"
              className="btn btn-danger btn-sm align-self-start"
              onClick={() => removeService(service.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <hr className="my-4" />

      {/* Portfolio */}
      <h4 className="mb-3">Our Portfolio</h4>

      <div className="mb-3">
        <label
          htmlFor="projectName"
          className="form-label"
        >
          Project Name
        </label>

        <input
          id="projectName"
          type="text"
          className="form-control"
          placeholder="Enter project name"
          value={projectName}
          maxLength={100}
          onChange={(e) =>
            setProjectName(e.target.value)
          }
        />
      </div>

      <div className="mb-3">
        <label
          htmlFor="projectDescription"
          className="form-label"
        >
          Project Description
        </label>

        <textarea
          id="projectDescription"
          className="form-control"
          rows="3"
          placeholder="Describe your project"
          value={projectDescription}
          maxLength={1000}
          onChange={(e) =>
            setProjectDescription(e.target.value)
          }
        />
      </div>

      <button
        type="button"
        className="btn btn-primary mb-4"
        onClick={addProject}
        disabled={portfolio.length >= MAX_PROJECTS}
      >
        + Add Project
      </button>

      <div className="added-items">
        {portfolio.map((project) => (
          <div
            className="card p-3 mb-2"
            key={project.id}
          >
            <h6>{project.name}</h6>

            <p>{project.description}</p>

            <button
              type="button"
              className="btn btn-danger btn-sm align-self-start"
              onClick={() => removeProject(project.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <hr className="my-4" />

      {/* Gallery */}
      <h4 className="mb-3">Business Gallery</h4>

      <p className="text-muted">
        Upload multiple images to showcase your business.
      </p>

      <div className="mb-3">
        <label
          htmlFor="galleryImages"
          className="form-label"
        >
          Select Gallery Images
        </label>

        <input
          id="galleryImages"
          type="file"
          className="form-control"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleGalleryUpload}
          disabled={gallery.length >= MAX_GALLERY_IMAGES}
        />

        <small className="text-muted">
          JPG, PNG and WebP images only. Maximum 5 MB
          per image.
        </small>

        <p className="text-muted mt-2">
          Gallery Images: {gallery.length} / 20
        </p>
      </div>

      <div className="row">
        {gallery.map((image) => (
          <div
            className="col-md-4 col-sm-6 mb-3"
            key={image.id}
          >
            <div className="card p-2 h-100">

              <GalleryPreview image={image} />

              <button
                type="button"
                className="btn btn-danger btn-sm mt-2"
                onClick={() =>
                  removeGalleryImage(image.id)
                }
              >
                Remove Image
              </button>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default ServicesPortfolio;