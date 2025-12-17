import SystemOverview from '../components/dashboard/SystemOverview.jsx';
import StatsGrid from '../components/dashboard/StatsGrid.jsx';
import RecentProducts from '../components/dashboard/RecentProducts.jsx';
import UsersTable from '../components/dashboard/UsersTable.jsx';
import ActivityAndQuickActions from '../components/dashboard/ActivityAndQuickActions.jsx';

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <SystemOverview />
      <StatsGrid />
      <RecentProducts />
      <UsersTable />
      <ActivityAndQuickActions />
    </div>
  );
}


