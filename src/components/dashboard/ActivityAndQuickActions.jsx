const activities = [
  {
    title: 'Product added to inventory',
    detail: 'MacBook Pro 16" M3 (PROD2024001)',
    date: 'Dec 4, 2024',
    tone: 'primary'
  },
  {
    title: 'Product assigned to Sarah Johnson',
    detail: 'Dell ThinkPad X1 Carbon (PROD2024001)',
    date: 'Dec 3, 2024',
    tone: 'primary'
  },
  {
    title: 'Product assigned to Michael Brown',
    detail: 'Apple MacBook Air M2 (PROD2024001)',
    date: 'Dec 2, 2024',
    tone: 'primary'
  },
  {
    title: 'Product sent for maintenance',
    detail: 'HP Spectre x360 - Screen replacement required',
    date: 'Jan 15, 2024',
    tone: 'warning'
  },
  {
    title: 'New user registered',
    detail: 'Amanda White - Staff Member',
    date: 'Jan 14, 2024',
    tone: 'success'
  }
];

const quickActions = [
  { title: 'View Users', description: 'View all registered users', action: 'Go', variant: 'users' },
  { title: 'View Products', description: 'View all registered products', action: 'Go', variant: 'products' },
  { title: 'View Assignments', description: 'View all product assignments', action: 'Go', variant: 'assignments' }
];

export default function ActivityAndQuickActions() {
  return (
    <section className="activity-quick">
      <div className="activity-panel">
        <div className="section-header">
          <h3>Recent Activity</h3>
          <button className="link-button">View all</button>
        </div>
        <ul className="activity-list">
          {activities.map((item) => (
            <li key={item.title} className="activity-item">
              <div className={`activity-icon activity-icon-${item.tone}`}></div>
              <div className="activity-body">
                <div className="activity-title">{item.title}</div>
                <div className="activity-detail">{item.detail}</div>
                <div className="activity-date">{item.date}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="quick-panel">
        <h3>Quick Actions</h3>
        <div className="quick-cards">
          {quickActions.map((item) => (
            <div key={item.title} className={`quick-card quick-card-${item.variant}`}>
              <div>
                <div className="quick-title">{item.title}</div>
                <div className="quick-desc">{item.description}</div>
              </div>
              <button className={`quick-button quick-button-${item.variant}`}>{item.action}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


