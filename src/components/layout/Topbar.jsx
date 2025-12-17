export default function Topbar() {
    return (
      <header className="topbar">
        <div>
          <h1 className="topbar-title">Dashboard</h1>
          <p className="topbar-subtitle">Welcome Back, Admin</p>
        </div>
  
        <div className="topbar-right">
          <button className="icon-button" aria-label="Search">🔍</button>
          <button className="icon-button" aria-label="Notifications">🔔</button>
          <button className="icon-button" aria-label="Settings">⚙️</button>
  
          <div className="topbar-profile">
            <div className="avatar-circle">A</div>
            <div className="topbar-profile-text">
              <span className="profile-email">admin@ihuza.com</span>
              <span className="profile-name">Admin</span>
            </div>
          </div>
        </div>
      </header>
    );
  }