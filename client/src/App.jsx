import { useCallback, useEffect, useMemo, useState } from "react";
import ApplicationTable from "./components/ApplicationTable";
import ApplicationToolbar from "./components/ApplicationToolbar";
import ApplicationForm from "./components/ApplicationForm";
import ConfirmDialog from "./components/ConfirmDialog";
import DashboardHeader from "./components/DashboardHeader";
import FeedbackState from "./components/FeedbackState";
import StatsGrid from "./components/StatsGrid";
import {
  createApplication,
  deleteApplication,
  getApplications,
  updateApplication,
} from "./services/applicationApi";
import "./App.css";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [editingApplication, setEditingApplication] = useState(null);
  const [isAddingApplication, setIsAddingApplication] = useState(false);
  const [deletingApplication, setDeletingApplication] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [mutationError, setMutationError] = useState("");

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setApplications(await getApplications());
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return applications.filter((application) => {
      const matchesSearch =
        !query ||
        [application.companyName, application.jobTitle].some((value) =>
          (value || "").toLocaleLowerCase().includes(query),
        );
      const matchesStatus = status === "All" || application.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [applications, search, status]);

  const hasFilters = Boolean(search.trim()) || status !== "All";

  const openAddForm = () => {
    setMutationError("");
    setIsAddingApplication(true);
  };

  const openEditForm = (application) => {
    setMutationError("");
    setEditingApplication(application);
  };

  const closeForm = () => {
    if (saving) return;
    setIsAddingApplication(false);
    setEditingApplication(null);
    setMutationError("");
  };

  const saveApplication = async (applicationData) => {
    setSaving(true);
    setMutationError("");

    try {
      if (editingApplication) {
        const updated = await updateApplication(editingApplication._id, applicationData);
        setApplications((current) =>
          current.map((item) => item._id === updated._id ? updated : item),
        );
      } else {
        const created = await createApplication(applicationData);
        setApplications((current) => [created, ...current]);
      }

      setIsAddingApplication(false);
      setEditingApplication(null);
    } catch (requestError) {
      setMutationError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const removeApplication = async () => {
    if (!deletingApplication) return;

    setDeleting(true);
    setMutationError("");
    try {
      await deleteApplication(deletingApplication._id);
      setApplications((current) =>
        current.filter((item) => item._id !== deletingApplication._id),
      );
      setDeletingApplication(null);
    } catch (requestError) {
      setMutationError(requestError.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="JobTrack home">
          <span className="brand-mark">J</span>
          <span>JobTrack</span>
        </a>
        <p className="sidebar-label">WORKSPACE</p>
        <a className="nav-link nav-link-active" href="#dashboard">
          <span className="nav-icon" aria-hidden="true">▦</span>
          Dashboard
        </a>
        <div className="sidebar-note">
          <span className="note-icon" aria-hidden="true">✦</span>
          <p>One step closer to your next opportunity.</p>
        </div>
        <div className="sidebar-footer">Your career, in progress.</div>
      </aside>

      <section className="main-panel" id="dashboard">
        <header className="topbar">
          <span>PERSONAL WORKSPACE</span>
          <span className="avatar" aria-label="Your profile">JT</span>
        </header>
        <div className="page-content">
          <DashboardHeader onAdd={openAddForm} />
          <StatsGrid applications={applications} />
          <section className="applications-panel" aria-label="Applications">
            <ApplicationToolbar
              search={search}
              onSearchChange={setSearch}
              status={status}
              onStatusChange={setStatus}
              resultCount={filteredApplications.length}
            />
            {loading ? (
              <FeedbackState type="loading" />
            ) : error ? (
              <FeedbackState
                type="error"
                message={error}
                onRetry={loadApplications}
              />
            ) : filteredApplications.length ? (
              <ApplicationTable
                applications={filteredApplications}
                onEdit={openEditForm}
                onDelete={(application) => {
                  setMutationError("");
                  setDeletingApplication(application);
                }}
              />
            ) : (
              <FeedbackState
                type={applications.length === 0 && !hasFilters ? "empty" : "no-results"}
                onAdd={openAddForm}
              />
            )}
          </section>
          <footer className="page-footer">
            <span>JobTrack</span>
            <span>Every application is progress.</span>
          </footer>
        </div>
      </section>
      {(isAddingApplication || editingApplication) && (
        <ApplicationForm
          key={editingApplication?._id || "new-application"}
          application={editingApplication}
          saving={saving}
          error={mutationError}
          onSubmit={saveApplication}
          onClose={closeForm}
        />
      )}
      {deletingApplication && (
        <ConfirmDialog
          application={deletingApplication}
          deleting={deleting}
          error={mutationError}
          onConfirm={removeApplication}
          onClose={() => {
            if (!deleting) {
              setDeletingApplication(null);
              setMutationError("");
            }
          }}
        />
      )}
    </main>
  );
}

export default App;
