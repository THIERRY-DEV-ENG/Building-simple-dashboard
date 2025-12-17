const stats = [
  { label: 'Total Users', value: 116 },
  { label: 'Total Products', value: 100 },
  { label: 'Assigned Products', value: 10 },
  { label: 'Unassigned Products', value: 90 }
];

export default function StatsGrid() {
  return (
    <section className="stats-grid">
      {stats.map((item) => (
        <div key={item.label} className="stat-card">
          <div className="stat-value">{item.value}</div>
          <div className="stat-label">{item.label}</div>
        </div>
      ))}
    </section>
  );
}


