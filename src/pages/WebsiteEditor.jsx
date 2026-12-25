import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getBusinessById, updateBusiness } from "../services/businessService";
import { mapAPIToBusiness } from "../utils/businessMapper";
import industryThemes from "../data/industryThemes";
import BasicTemplate from "../components/templates/previews/BasicTemplate";
import StandardTemplate from "../components/templates/previews/StandardTemplate";
import ProfessionalTemplate from "../components/templates/previews/ProfessionalTemplate";
import PremiumTemplate from "../components/templates/previews/PremiumTemplate";

const templates = { Basic: BasicTemplate, Standard: StandardTemplate, Professional: ProfessionalTemplate, Premium: PremiumTemplate };

export default function WebsiteEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState({ companyName: "", tagline: "", aboutCompany: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getBusinessById(id).then((result) => {
      if (!result.success || !result.website) throw new Error("Website could not be loaded.");
      if (!active) return;
      const w = result.website;
      setSaved(w);
      setDraft({ companyName: w.companyName || "", tagline: w.tagline || "", aboutCompany: w.aboutCompany || "" });
    }).catch((e) => { if (active) setError(e.message || "Unable to load editor."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  const previewBusiness = useMemo(() => {
    if (!saved) return null;
    const mapped = mapAPIToBusiness(saved);
    return { ...mapped, companyInfo: { ...mapped.companyInfo, ...draft } };
  }, [saved, draft]);
  const theme = saved ? industryThemes[previewBusiness.companyInfo.industry] || industryThemes.Other : null;
  const Preview = saved ? templates[saved.selectedPlan] || BasicTemplate : BasicTemplate;

  const save = async () => {
    if (!draft.companyName.trim() || !draft.tagline.trim() || !draft.aboutCompany.trim()) {
      toast.error("Please complete the company name, tagline and description."); return;
    }
    setSaving(true);
    try {
      const response = await updateBusiness(id, draft);
      if (!response.success || !response.website) throw new Error(response.message || "Save failed.");
      setSaved(response.website);
      toast.success("Website changes saved successfully.");
    } catch (e) {
      toast.error(e.message || "Unable to save changes.");
    } finally { setSaving(false); }
  };

  if (loading) return <main className="container py-5">Loading website editor…</main>;
  if (error || !saved) return <main className="container py-5"><h2>Editor unavailable</h2><p>{error}</p><Link to="/dashboard">Back to dashboard</Link></main>;

  return <main className="container-fluid py-4" style={{ background: "#f4f6fb", minHeight: "100vh" }}>
    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 px-2 mb-4">
      <div><h2 className="fw-bold mb-1">Live Website Editor</h2><p className="text-muted mb-0">Edit your content and see the preview update instantly.</p></div>
      <div className="d-flex gap-2"><button className="btn btn-outline-secondary" onClick={() => navigate(`/site/${saved.slug}`)} disabled={!saved.isPublished}>View published site</button><button className="btn btn-primary px-4" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save changes"}</button></div>
    </div>
    <div className="row g-4">
      <section className="col-lg-4 col-xl-3"><div className="card border-0 shadow-sm rounded-4"><div className="card-body p-4"><h5 className="fw-bold mb-4">Website content</h5>
        <label className="form-label fw-semibold">Company name</label><input className="form-control mb-3" value={draft.companyName} onChange={e => setDraft(v => ({ ...v, companyName: e.target.value }))} />
        <label className="form-label fw-semibold">Tagline</label><input className="form-control mb-3" value={draft.tagline} onChange={e => setDraft(v => ({ ...v, tagline: e.target.value }))} />
        <label className="form-label fw-semibold">About your business</label><textarea className="form-control mb-3" rows="7" value={draft.aboutCompany} onChange={e => setDraft(v => ({ ...v, aboutCompany: e.target.value }))} />
        <div className="small text-muted mb-3">Selected design: <strong>{saved.selectedPlan || "Basic"}</strong></div>
        <button className="btn btn-primary w-100" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save and publish updates"}</button>
        <p className="small text-muted mt-3 mb-0">Your existing website URL is preserved when you save.</p>
      </div></div></section>
      <section className="col-lg-8 col-xl-9"><div className="bg-white rounded-4 shadow-sm p-2 p-md-3"><div className="d-flex align-items-center justify-content-between px-2 py-2"><strong>Live preview</strong><span className="badge text-bg-success">Updates as you type</span></div><div className="border rounded-3 overflow-hidden"><Preview business={previewBusiness} theme={theme} /></div></div></section>
    </div>
  </main>;
}
