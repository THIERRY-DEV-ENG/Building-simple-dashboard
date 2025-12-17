const users = [
  { name: 'John Smith', email: 'john.smith@ihuza.com', role: 'Admin', status: 'Active', lastLogin: '2 hours ago' },
  { name: 'Sarah Johnson', email: 'sarah@ihuza.com', role: 'Manager', status: 'Active', lastLogin: '5 hours ago' },
  { name: 'Michael Brown', email: 'm.brown@ihuza.com', role: 'Staff', status: 'Active', lastLogin: '1 day ago' },
  { name: 'Emily Davis', email: 'emily@ihuza.com', role: 'Staff', status: 'Inactive', lastLogin: '3 days ago' },
  { name: 'David Wilson', email: 'd.wilson@ihuza.com', role: 'Staff', status: 'Active', lastLogin: '6 hours ago' },
  { name: 'Lisa Anderson', email: 'lisa.a@ihuza.com', role: 'Manager', status: 'Active', lastLogin: '30 min ago' },
  { name: 'Robert Taylor', email: 'rtaylor@ihuza.com', role: 'Staff', status: 'Active', lastLogin: '2 days ago' },
  { name: 'Jennifer Miller', email: 'jmiller@ihuza.com', role: 'Staff', status: 'Active', lastLogin: '4 hours ago' },
  { name: 'Christopher Lee', email: 'c.lee@ihuza.com', role: 'Admin', status: 'Active', lastLogin: '1 hour ago' },
  { name: 'Amanda White', email: 'a.white@ihuza.com', role: 'Staff', status: 'Inactive', lastLogin: '1 week ago' }
];

export default function UsersTable() {
  return (
    <section className="users-section">
      <div className="section-header">
        <h3>Users</h3>
        <button className="primary-button">Add User</button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.email}>
                <td>
                  <div className="user-cell">
                    <div className="avatar-circle small">{user.name.charAt(0)}</div>
                    <div className="user-meta">
                      <div className="user-name">{user.name}</div>
                      <div className="user-email">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span>
                </td>
                <td>
                  <span
                    className={`badge ${
                      user.status === 'Active' ? 'badge-success' : 'badge-danger'
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td>{user.lastLogin}</td>
                <td>
                  <button className="link-button">Edit</button>
                  <button className="link-button danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

