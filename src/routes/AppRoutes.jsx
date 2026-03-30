import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import HowItWorks from '../pages/HowItWorks';
import ExplorePaths from '../pages/ExplorePaths';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import Onboarding from '../pages/Onboarding';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import AdminDashboard from '../admin/AdminDashboard';
import AdminLogin from '../admin/AdminLogin';
import ManagePaths from '../admin/pages/ManagePaths';
import ManageResources from '../admin/pages/ManageResources';
import ManageCourses from '../admin/pages/ManageCourses';
import NotFoundPage from '../pages/NotFoundPage';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/how-it-works" element={<HowItWorks />} />
    <Route path="/explore-paths" element={<ExplorePaths />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} requireOnboardingCompleted={true} />} />
    <Route path="/onboarding" element={<ProtectedRoute element={<Onboarding />} requireOnboardingCompleted={false} />} />
    <Route path="/profile" element={<ProtectedRoute element={<Profile />} />} />
    <Route path="/settings" element={<ProtectedRoute element={<Settings />} />} />
    <Route path="/my-path" element={<ProtectedRoute element={<Dashboard />} />} /> {/* Placeholder */}
    <Route path="/progress" element={<ProtectedRoute element={<Dashboard />} />} /> {/* Placeholder */}
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/admin/paths" element={<ManagePaths />} />
    <Route path="/admin/resources" element={<ManageResources />} />
    <Route path="/admin/courses" element={<ManageCourses />} />
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default AppRoutes;
