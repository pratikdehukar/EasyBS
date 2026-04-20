function StatsCards({ stats }) {
  return (
    <div className="stats-grid">
      <div className="card">
        <h3>Total Leads</h3>
        <p>{stats.totalLeads}</p>
      </div>
      <div className="card">
        <h3>Today's Leads</h3>
        <p>{stats.todayLeads}</p>
      </div>
    </div>
  );
}

export default StatsCards;
