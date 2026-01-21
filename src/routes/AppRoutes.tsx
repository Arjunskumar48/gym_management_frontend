import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Login from '../pages/Login';
import MembersList from '../pages/MembersList';
import AddMember from '../pages/AddMember';

const AppRoutes: React.FC = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Navigate to="/members" replace />} />
                <Route path="members" element={<MembersList />} />
                <Route path="members/add" element={<AddMember />} />
                <Route path="dashboard" element={<div>Dashboard Placeholder</div>} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
