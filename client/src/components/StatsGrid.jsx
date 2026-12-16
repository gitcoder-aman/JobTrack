import StatCard from "./StatCard";

const STATUSES = [
  { key: "Applied", tone: "blue", icon: "↗" },
  { key: "Interview", tone: "purple", icon: "◎" },
  { key: "Selected", tone: "green", icon: "✓" },
  { key: "Rejected", tone: "orange", icon: "↘" },
];

function StatsGrid({ applications }) {
  const counts = applications.reduce(
    (result, application) => {
      result[application.status] = (result[application.status] || 0) + 1;
      return result;
    },
    {},
  );

  return (
    <section className="stats-grid" aria-label="Application statistics">
      <StatCard
        label="Total applications"
        value={applications.length}
        tone="blue"
        icon="▦"
      />
      {STATUSES.map(({ key, tone, icon }) => (
        <StatCard
          key={key}
          label={key}
          value={counts[key] || 0}
          tone={tone}
          icon={icon}
        />
      ))}
    </section>
  );
}

export default StatsGrid;
