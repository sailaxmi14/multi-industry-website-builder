import { useState } from "react";
import { LuKeyRound, LuLogOut, LuUser } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import PageHead from "../components/dashboard/PageHead";
import LoadError from "../components/dashboard/LoadError";
import PasswordField from "../components/ui/PasswordField";
import { useAuth } from "../context/AuthContext";
import useResource from "../hooks/useResource";
import { changePassword, saveProfile } from "../services/dashboardService";
import { formatDate } from "../utils/format";

function ProfileForm() {
  const { user, updateUser } = useAuth();
  const { data, error: loadError, failed, reload } = useResource("/auth/profile");
  const [name, setName] = useState(user.name || "");
  const [nameEdited, setNameEdited] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const currentName = data?.user.name ?? user.name ?? "";
  const displayedName = nameEdited ? name : currentName;

  const save = async (event) => {
    event.preventDefault();

    const nextName = displayedName.trim();

    if (nextName.length < 2) {
      setError("Enter at least 2 characters.");
      return;
    }

    setSaving(true);

    try {
      const saved = await saveProfile(nextName);

      updateUser({ name: saved.name });
      setName(saved.name);
      setNameEdited(false);
      toast.success("Your name was saved.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="panel settings-panel">
      <header>
        <LuUser aria-hidden="true" />
        <h2>Your profile</h2>
        <p>
          Your name appears on receipts.
          {data && ` Member since ${formatDate(data.user.createdAt)}.`}
        </p>
      </header>

      {failed && <LoadError text={loadError} onRetry={reload} />}

      <form onSubmit={save} noValidate>
        <label className={`field${error ? " has-error" : ""}`}>
          <span className="field-label">Full name</span>
          <input
            type="text"
            className="form-control"
            autoComplete="name"
            maxLength={100}
            value={displayedName}
            onChange={(event) => {
              setName(event.target.value);
              setNameEdited(true);
              setError("");
            }}
          />
          {error && <span className="field-error" role="alert">{error}</span>}
        </label>

        <label className="field">
          <span className="field-label">Email address</span>
          <input
            type="email"
            className="form-control"
            value={data?.user.email || user.email || ""}
            readOnly
          />
          <span className="field-hint">
            You log in with this address. It cannot be changed.
          </span>
        </label>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={saving || displayedName.trim() === currentName}
        >
          {saving ? "Savingâ€¦" : "Save Name"}
        </button>
      </form>
    </section>
  );
}

const emptyPasswords = { current: "", next: "", repeat: "" };

function PasswordForm() {
  const [form, setForm] = useState(emptyPasswords);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const change = (field) => (event) => {
    setForm({ ...form, [field]: event.target.value });
    setErrors({ ...errors, [field]: "" });
  };

  const save = async (event) => {
    event.preventDefault();

    const found = {
      ...(!form.current && { current: "Enter your current password." }),
      ...(form.next.length < 8 && { next: "Use at least 8 characters." }),
      ...(form.next !== form.repeat && {
        repeat: "The two passwords do not match."
      })
    };

    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);

    try {
      await changePassword(form.current, form.next);
      setForm(emptyPasswords);
      toast.success("Your password was changed.");
    } catch (error) {
      setErrors(/current password/i.test(error.message)
        ? { current: error.message }
        : { next: error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="panel settings-panel">
      <header>
        <LuKeyRound aria-hidden="true" />
        <h2>Password</h2>
        <p>Use at least 8 characters that you do not use anywhere else.</p>
      </header>

      <form onSubmit={save} noValidate>
        <PasswordField
          label="Current password"
          autoComplete="current-password"
          value={form.current}
          error={errors.current}
          onChange={change("current")}
        />
        <PasswordField
          label="New password"
          autoComplete="new-password"
          value={form.next}
          error={errors.next}
          onChange={change("next")}
        />
        <PasswordField
          label="Repeat new password"
          autoComplete="new-password"
          value={form.repeat}
          error={errors.repeat}
          onChange={change("repeat")}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={saving || !form.current || !form.next || !form.repeat}
        >
          {saving ? "Changingâ€¦" : "Change Password"}
        </button>
      </form>
    </section>
  );
}

function Settings() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <PageHead title="Settings" text="Your account on ClickNGo." />

      <ProfileForm />
      <PasswordForm />

      <section className="panel settings-panel">
        <header>
          <LuLogOut aria-hidden="true" />
          <h2>This device</h2>
          <p>Log out if other people use this computer or phone.</p>
        </header>
        <div>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Log Out of This Device
          </button>
        </div>
      </section>
    </>
  );
}

export default Settings;

