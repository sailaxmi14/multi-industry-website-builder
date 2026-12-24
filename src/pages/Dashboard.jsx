import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";

import {
  getBusinesses,
  deleteBusiness
} from "../services/businessService";

import { getIndustryName } from "../utils/businessMapper";

const Dashboard = () => {
  const { user } = useAuth();

  const [websites, setWebsites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [reload, setReload] = useState(0);

  // Retrieve the logged-in user's websites
  useEffect(() => {
    let active = true;

    const fetchWebsites = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getBusinesses();

        if (!response.success || !Array.isArray(response.websites)) {
          throw new Error("Invalid website response.");
        }

        if (active) {
          setWebsites(response.websites);
        }
      } catch (error) {
        if (active) {
          setError(
            error.message || "Unable to retrieve business profiles."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchWebsites();

    return () => {
      active = false;
    };
  }, [reload]);

  // Generate the frontend public website URL
  const getPublicUrl = (slug) => {
    return `${window.location.origin}/site/${encodeURIComponent(slug)}`;
  };

  // Copy published website URL
  const handleCopyLink = async (slug) => {
    try {
      const publicUrl = getPublicUrl(slug);

      await navigator.clipboard.writeText(publicUrl);

      toast.success("Website link copied successfully!");
    } catch {
      toast.error("Unable to copy website link.");
    }
  };

  // Delete business profile
  const handleDelete = async (website) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${website.companyName}"? ` +
      "This will permanently remove the business profile and its public website."
    );

    if (!confirmed) return;

    try {
      setDeletingId(website.id);

      await deleteBusiness(website.id);

      setWebsites((previousWebsites) =>
        previousWebsites.filter(
          (item) => item.id !== website.id
        )
      );

      toast.success("Business profile deleted successfully.");
    } catch (error) {
      toast.error(
        error.message || "Unable to delete business profile."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="container py-5">

      {/* Dashboard Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

        <div>
          <h2 className="fw-bold">
            Welcome, {user?.name || "User"}!
          </h2>

          <p className="text-muted mb-0">
            Create and manage your business websites.
          </p>
        </div>

        <Link
          to="/business-form"
          className="btn btn-primary"
        >
          + Create Business Website
        </Link>

      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-5">
          <div
            className="spinner-border text-primary"
            role="status"
          >
            <span className="visually-hidden">
              Loading...
            </span>
          </div>

          <p className="mt-3">
            Loading your websites...
          </p>
        </div>
      )}

      {/* Error Message */}
      {!loading && error && (
        <div className="alert alert-danger">

          <p>{error}</p>

          <button
            className="btn btn-outline-danger"
            onClick={() => setReload((value) => value + 1)}
          >
            Try Again
          </button>

        </div>
      )}

      {/* Empty Dashboard */}
      {!loading && !error && websites.length === 0 && (
        <div className="card border-0 shadow-sm text-center p-5">

          <h4 className="fw-bold">
            No Business Websites Yet
          </h4>

          <p className="text-muted">
            Create your first business profile and choose
            a website template.
          </p>

          <div>
            <Link
              to="/business-form"
              className="btn btn-primary"
            >
              Create Your First Website
            </Link>
          </div>

        </div>
      )}

      {/* Business Profiles */}
      {!loading && !error && websites.length > 0 && (
        <>
          <h4 className="fw-bold mb-4">
            My Websites ({websites.length})
          </h4>

          <div className="row g-4">

            {websites.map((website) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={website.id}
              >
                <div className="card h-100 shadow-sm border-0">

                  <div className="card-body d-flex flex-column">

                    {/* Company Logo */}
                    {website.logoUrl && (
                      <div className="text-center mb-3">
                        <img
                          src={website.logoUrl}
                          alt={`${website.companyName} logo`}
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "contain"
                          }}
                        />
                      </div>
                    )}

                    {/* Company Details */}
                    <h4 className="fw-bold">
                      {website.companyName}
                    </h4>

                    <p className="text-muted">
                      {website.tagline}
                    </p>

                    <p>
                      <strong>Industry: </strong>
                      {getIndustryName(website.industry)}
                    </p>

                    <p>
                      <strong>Selected Plan: </strong>
                      {website.selectedPlan || "Not selected"}
                    </p>

                    {website.price > 0 && (
                      <p>
                        <strong>Price: </strong>
                        ₹{Number(website.price).toLocaleString("en-IN")}
                      </p>
                    )}

                    {/* Payment and Publication Status */}
                    <div className="d-flex flex-wrap gap-2 mb-3">

                      <span
                        className={`badge ${
                          website.isPaid
                            ? "bg-success"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {website.isPaid ? "Paid" : "Unpaid"}
                      </span>

                      <span
                        className={`badge ${
                          website.isPublished
                            ? "bg-success"
                            : "bg-secondary"
                        }`}
                      >
                        {website.isPublished
                          ? "Published"
                          : "Unpublished"}
                      </span>

                    </div>

                    {/* Published Website Link */}
                    {website.isPaid &&
                      website.isPublished &&
                      website.slug && (
                        <div className="mb-3">

                          <small className="text-muted">
                            Public Website URL
                          </small>

                          <a
                            href={getPublicUrl(website.slug)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="d-block text-break"
                          >
                            {getPublicUrl(website.slug)}
                          </a>

                        </div>
                      )}

                    {/* Dashboard Actions */}
                    <div className="mt-auto d-grid gap-2">

                      <Link
                        to={`/business-form?id=${website.id}`}
                        className="btn btn-outline-primary"
                      >
                        Edit Details
                      </Link>

                      {!website.isPaid && (
                        <Link
                          to={`/templates?id=${website.id}`}
                          className="btn btn-primary"
                        >
                          Choose Template
                        </Link>
                      )}

                      {website.isPaid &&
                        website.isPublished &&
                        website.slug && (
                          <>
                            <a
                              href={getPublicUrl(website.slug)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-success"
                            >
                              View Website
                            </a>

                            <button
                              type="button"
                              className="btn btn-outline-success"
                              onClick={() =>
                                handleCopyLink(website.slug)
                              }
                            >
                              Copy Website Link
                            </button>
                          </>
                        )}

                      <button
                        type="button"
                        className="btn btn-outline-danger"
                        disabled={deletingId !== null}
                        onClick={() => handleDelete(website)}
                      >
                        {deletingId === website.id
                          ? "Deleting..."
                          : "Delete Website"}
                      </button>

                    </div>

                  </div>
                </div>
              </div>
            ))}

          </div>
        </>
      )}

    </div>
  );
};

export default Dashboard;