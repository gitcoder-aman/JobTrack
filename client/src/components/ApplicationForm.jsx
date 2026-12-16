import { useState } from "react";

const toDateInput = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const timezoneOffset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 10);
};

const getInitialValues = (application) => ({
  companyName: application?.companyName || "",
  jobTitle: application?.jobTitle || "",
  location: application?.location || "",
  status: application?.status || "Applied",
  appliedDate: toDateInput(application?.appliedDate),
  jobLink: application?.jobLink || "",
  notes: application?.notes || "",
});

function ApplicationForm({ application, saving, error, onSubmit, onClose }) {
  const [values, setValues] = useState(() => getInitialValues(application));

  const updateField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSubmit({
      companyName: values.companyName.trim(),
      jobTitle: values.jobTitle.trim(),
      location: values.location.trim(),
      status: values.status,
      ...(values.appliedDate ? { appliedDate: values.appliedDate } : {}),
      jobLink: values.jobLink.trim(),
      notes: values.notes.trim(),
    });
  };

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onClose();
    }}>
      <section
        className="dialog-card application-form-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-form-title"
      >
        <header className="dialog-header">
          <div>
            <p className="dialog-eyebrow">{application ? "KEEP IT UP TO DATE" : "NEW OPPORTUNITY"}</p>
            <h2 id="application-form-title">
              {application ? "Edit application" : "Add application"}
            </h2>
          </div>
          <button
            className="dialog-close"
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close form"
          >
            ×
          </button>
        </header>

        <form onSubmit={submit}>
          <div className="form-grid">
            <label className="form-field">
              <span>Company <i>*</i></span>
              <input
                autoFocus
                autoComplete="organization"
                name="companyName"
                value={values.companyName}
                onChange={updateField}
                maxLength={120}
                required
                placeholder="e.g. Northstar Labs"
              />
            </label>
            <label className="form-field">
              <span>Job title <i>*</i></span>
              <input
                autoComplete="organization-title"
                name="jobTitle"
                value={values.jobTitle}
                onChange={updateField}
                maxLength={120}
                required
                placeholder="e.g. Product Designer"
              />
            </label>
            <label className="form-field">
              <span>Location</span>
              <input
                autoComplete="address-level2"
                name="location"
                value={values.location}
                onChange={updateField}
                maxLength={120}
                placeholder="e.g. Remote"
              />
            </label>
            <label className="form-field">
              <span>Status</span>
              <select name="status" value={values.status} onChange={updateField}>
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>
            </label>
            <label className="form-field">
              <span>Date applied</span>
              <input
                type="date"
                name="appliedDate"
                value={values.appliedDate}
                onChange={updateField}
              />
            </label>
            <label className="form-field">
              <span>Job link</span>
              <input
                type="url"
                name="jobLink"
                value={values.jobLink}
                onChange={updateField}
                maxLength={2048}
                placeholder="https://"
              />
            </label>
            <label className="form-field form-field-wide">
              <span>Notes</span>
              <textarea
                name="notes"
                value={values.notes}
                onChange={updateField}
                maxLength={2000}
                rows={3}
                placeholder="Interview details, follow-up reminders, or anything to remember…"
              />
            </label>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <footer className="dialog-actions">
            <button
              className="button button-secondary"
              type="button"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>
            <button className="button button-primary" type="submit" disabled={saving}>
              {saving ? "Saving…" : application ? "Save changes" : "Add application"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

export default ApplicationForm;
