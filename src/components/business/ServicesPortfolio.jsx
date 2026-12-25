
import { useState } from "react";

function ServicesPortfolio({ data, onChange }) {
  const [serviceName, setServiceName] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");

  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  const services = data.services || [];
  const portfolio = data.portfolio || [];
  const gallery = data.gallery || [];

  // Add service
  const addService = () => {
    if (!serviceName.trim()) {
      alert("Please enter a service name.");
      return;
    }

    const newService = {
      id: Date.now(),
      name: serviceName,
      description: serviceDescription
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

  // Add project
  const addProject = () => {
    if (!projectName.trim()) {
      alert("Please enter a project name.");
      return;
    }

    const newProject = {
      id: Date.now(),
      name: projectName,
      description: projectDescription
    };

    onChange("portfolio", [...portfolio, newProject]);

    setProjectName("");
    setProjectDescription("");
  };

  // Remove project
  const removeProject = (id) => {
    onChange(
      "portfolio",
      portfolio.filter((project) => project.id !== id)
    );
  };

  // Handle gallery uploads
  const handleGalleryUpload = (event) => {
    const files = Array.from(event.target.files || []);

    const validFiles = files.filter((file) =>
      file.type.startsWith("image/")
    );

    if (validFiles.length !== files.length) {
      alert("Please select image files only.");
    }

    const newImages = validFiles.map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      file,
      preview: URL.createObjectURL(file)
    }));

    onChange("gallery", [...gallery, ...newImages]);

    event.target.value = "";
  };

  // Remove gallery image
  const removeGalleryImage = (id) => {
    const imageToRemove = gallery.find((image) => image.id === id);

    if (imageToRemove?.preview) {
      URL.revokeObjectURL(imageToRemove.preview);
    }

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
        <label className="form-label">Service Name</label>

        <input
          type="text"
          className="form-control"
          placeholder="Example: Web Development"
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Service Description</label>

        <textarea
          className="form-control"
          rows="3"
          placeholder="Describe your service"
          value={serviceDescription}
          onChange={(e) => setServiceDescription(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="btn btn-primary mb-4"
        onClick={addService}
      >
        + Add Service
      </button>

      <div className="added-items">
        {services.map((service) => (
          <div className="card p-3 mb-2" key={service.id}>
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
        <label className="form-label">Project Name</label>

        <input
          type="text"
          className="form-control"
          placeholder="Enter project name"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Project Description</label>

        <textarea
          className="form-control"
          rows="3"
          placeholder="Describe your project"
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="btn btn-primary mb-4"
        onClick={addProject}
      >
        + Add Project
      </button>

      <div className="added-items">
        {portfolio.map((project) => (
          <div className="card p-3 mb-2" key={project.id}>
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
        <label className="form-label">
          Select Gallery Images
        </label>

        <input
          type="file"
          className="form-control"
          accept="image/*"
          multiple
          onChange={handleGalleryUpload}
        />

        <small className="text-muted">
          You can select multiple images.
        </small>
      </div>

      <div className="row">
        {gallery.map((image) => (
          <div className="col-md-4 col-sm-6 mb-3" key={image.id}>
            <div className="card p-2 h-100">

              <img
                src={image.preview || image.url || ""}
                alt="Business gallery"
                className="img-fluid rounded"
                style={{
                  height: "160px",
                  width: "100%",
                  objectFit: "cover"
                }}
              />

              <button
                type="button"
                className="btn btn-danger btn-sm mt-2"
                onClick={() => removeGalleryImage(image.id)}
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
