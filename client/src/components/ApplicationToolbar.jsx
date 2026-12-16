const STATUSES = ["Applied", "Interview", "Selected", "Rejected"];

function ApplicationToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  resultCount,
}) {
  return (
    <div className="application-toolbar">
      <div className="toolbar-title">
        <h2>Applications <span>{resultCount}</span></h2>
        <p>Your opportunities at a glance</p>
      </div>
      <div className="toolbar-controls">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search company or role"
            aria-label="Search company or job title"
          />
        </label>
        <label className="filter-field">
          <span className="sr-only">Filter by status</span>
          <select
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All statuses</option>
            {STATUSES.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

export default ApplicationToolbar;
