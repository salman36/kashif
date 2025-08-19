import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DriverLayout from '../layout/DriverLayout';
import DriverLatter from '../pages/driver/DriverLatter';
import DriverDashboard from '../pages/driver/DriverDashboard';
import DriverLogin from '../components/DriverLogin';
import AddPassengerForm from '../pages/driver/AddPassangerForm';

const DriverRoutes = () => {
    const isAuthenticated = !!localStorage.getItem('driverToken');

    return (
        <Routes>
            <Route
                path="/login"
                element={isAuthenticated ? <Navigate to="/driver/dashboard" /> : <DriverLogin />}
            />

            <Route
                path="/*"
                element={
                    isAuthenticated ? (
                        <DriverLayout>
                            <Routes>
                                <Route path="/dashboard" element={<DriverDashboard />} />
                                <Route path="/driver-latter" element={<DriverLatter />} />
                                <Route path="/add-passenger" element={<AddPassengerForm />} />
                                <Route path="*" element={<Navigate to="/driver/dashboard" />} />
                            </Routes>
                        </DriverLayout>
                    ) : (
                        <Navigate to="/driver/login" />
                    )
                }
            />
        </Routes>
    );
};

export default DriverRoutes;