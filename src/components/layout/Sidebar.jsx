import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/users', label: 'Users', icon: '👥', badge: 116 },
  { to: '/products', label: 'Products', icon: '📦', badge: 100 },
  { to: '/assignments', label: 'Assignments', icon: '📝', badge: 10 },
  { to: '/categories', label: 'Categories', icon: '📂' }
];

export default function Sidebar() {
  return (
    <div className="sidebar-inner">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">i</div>
        <div className="sidebar-logo-text">
          <span className="logo-title">iHUZA</span>
          <span className="logo-subtitle">INVENTORY</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' sidebar-link-active' : '')
            }
          >
            <span className="sidebar-link-left">
              <span className="sidebar-link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </span>
            {item.badge != null && (
              <span className="sidebar-badge">{item.badge}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-logout">
        <span>⟵</span>
        <span>Logout</span>
      </button>
    </div>
  );
}