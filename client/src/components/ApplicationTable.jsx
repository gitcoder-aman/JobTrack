const formatDate = (date) => {
  if (!date) return "—";
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? "—"
    : new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(parsedDate);
};

function ApplicationTable({ applications, onEdit, onDelete }) {
  return (
    <div className="table-scroll">
      <table className="application-table">
        <thead>
          <tr>
            <th scope="col">COMPANY &amp; ROLE</th>
            <th scope="col">LOCATION</th>
            <th scope="col">APPLIED</th>
            <th scope="col">STATUS</th>
            <th scope="col"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <tr key={application._id}>
              <td>
                <div className="company-cell">
                  <span className="company-avatar" aria-hidden="true">
                    {(application.companyName || "?").trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="company-copy">
                    <strong>{application.companyName}</strong>
                    <span>{application.jobTitle}</span>
                  </span>
                </div>
              </td>
              <td className="muted-cell">{application.location || "—"}</td>
              <td className="muted-cell">{formatDate(application.appliedDate)}</td>
              <td>
                <span className={`status-badge status-${(application.status || "applied").toLowerCase()}`}>
                  <span className="status-dot" />
                  {application.status || "Applied"}
                </span>
              </td>
              <td>
                <div className="row-actions">
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => onEdit(application)}
                    aria-label={`Edit ${application.companyName} application`}
                    title="Edit application"
                  >
                    ↗
                  </button>
                  <button
                    className="icon-button icon-button-danger"
                    type="button"
                    onClick={() => onDelete(application)}
                    aria-label={`Delete ${application.companyName} application`}
                    title="Delete application"
                  >
                    ×
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ApplicationTable;
