function ConfirmDialog({ application, deleting, error, onConfirm, onClose }) {
  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !deleting) onClose();
    }}>
      <section
        className="dialog-card confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
      >
        <span className="confirm-icon" aria-hidden="true">!</span>
        <h2 id="confirm-title">Delete this application?</h2>
        <p id="confirm-description">
          This will permanently remove the <strong>{application.companyName}</strong> application
          for <strong>{application.jobTitle}</strong>.
        </p>
        {error && <p className="form-error" role="alert">{error}</p>}
        <footer className="dialog-actions">
          <button
            className="button button-secondary"
            type="button"
            onClick={onClose}
            disabled={deleting}
          >
            Keep application
          </button>
          <button
            className="button button-danger"
            type="button"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? "Deleting…" : "Delete application"}
          </button>
        </footer>
      </section>
    </div>
  );
}

export default ConfirmDialog;
