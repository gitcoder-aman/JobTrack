function FeedbackState({ type, message, onRetry, onAdd }) {
  if (type === "loading") {
    return (
      <div className="feedback-state" role="status" aria-live="polite">
        <span className="loading-spinner" />
        <strong>Loading your applications</strong>
        <p>Gathering everything in one place…</p>
      </div>
    );
  }

  if (type === "error") {
    return (
      <div className="feedback-state feedback-error" role="alert">
        <span className="feedback-symbol" aria-hidden="true">!</span>
        <strong>We couldn’t load your applications</strong>
        <p>{message}</p>
        <button className="button button-secondary" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  if (type === "empty") {
    return (
      <div className="feedback-state">
        <span className="feedback-symbol feedback-symbol-soft" aria-hidden="true">✦</span>
        <strong>No applications yet</strong>
        <p>Add your first opportunity to start tracking your job search.</p>
        <button className="button button-primary" onClick={onAdd}>
          <span aria-hidden="true">＋</span> Add your first application
        </button>
      </div>
    );
  }

  return (
    <div className="feedback-state feedback-no-results">
      <span className="feedback-symbol feedback-symbol-soft" aria-hidden="true">⌕</span>
      <strong>No matching applications</strong>
      <p>Try a different search or status filter.</p>
    </div>
  );
}

export default FeedbackState;
