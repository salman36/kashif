// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { loggedIn } = useAuth();

  // If user is logged in, show the protected route (Dashboard)
  // Otherwise, redirect to login page
  return loggedIn ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
