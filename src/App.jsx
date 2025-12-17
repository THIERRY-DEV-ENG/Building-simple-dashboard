import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';

function Placeholder({ title }) {
  return (
    <div className="page-placeholder-card">
      <h2>{title}</h2>
      <p>This page is not implemented yet. Use the Dashboard to view the full design.</p>
    </div>
  );
}

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<Placeholder title="Users" />} />
        <Route path="/products" element={<Placeholder title="Products" />} />
        <Route path="/assignments" element={<Placeholder title="Assignments" />} />
        <Route path="/categories" element={<Placeholder title="Categories" />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppLayout>
  );
}