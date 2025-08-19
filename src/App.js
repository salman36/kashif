// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Drivers from "./pages/Drivers";
import Dashboard from "./pages/Dashboard";
import Companies from "./pages/Companies";
import Layout from "./layout/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import DriverRoutes from "./routes/DriverRoutes"; // Import the DriverRoutes component
import DriverTripDetails from "./pages/DriverTripDetails";
import AddPassangerForm from "./pages/AddPassangerForm";
import Cites from "./pages/Cities";

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Routes */}
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/companies"
          element={
            <ProtectedRoute>
              <Layout>
                <Companies />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/drivers"
          element={
            <ProtectedRoute>
              <Layout>
                <Drivers />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/Cites"
          element={
            <ProtectedRoute>
              <Layout>
                <Cites />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/add-passenger"
          element={
            <ProtectedRoute>
              <Layout>
                <AddPassangerForm />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/driver/trips/:id"
          element={
            <ProtectedRoute>
              <Layout>
                <DriverTripDetails />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Driver Routes - nested under /driver */}
        <Route path="/driver/*" element={<DriverRoutes />} />

        {/* Default redirect */}
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
