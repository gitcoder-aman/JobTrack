function DashboardHeader({ onAdd }) {
  return (
    <header className="dashboard-heading">
      <div>
        <p className="eyebrow">YOUR JOB SEARCH, ORGANIZED</p>
        <h1>Good things take <span>applications.</span></h1>
        <p className="page-intro">
          Keep every opportunity moving forward, all in one place.
        </p>
      </div>
      <button className="button button-primary add-button" onClick={onAdd}>
        <span aria-hidden="true">＋</span>
        Add application
      </button>
    </header>
  );
}

export default DashboardHeader;
