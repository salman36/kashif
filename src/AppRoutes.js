// src/AppRoutes.js
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddPassangerForm from './pages/AddPassangerForm';
import Cites from './pages/Cities';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Default redirect from root to /admin/dashboard */}
      <Route path="/" element={<Navigate to="/admin/dashboard" />} />

      {/* Dashboard Route */}
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/cites" element={<Cites />} />

      {/* Add Passenger Route */}
      <Route path="/admin/add-passenger" element={<AddPassangerForm />} />
    </Routes>
  );
}
