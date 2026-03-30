import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const UserNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // Implement dark mode toggle logic here
    document.body.classList.toggle('dark-mode', !darkMode);
  };

  return (
    <nav className="user-navbar">
      <div className="navbar-brand">
        <span className="brand-link">Techies Pathfinder</span>
      </div>
      <ul className="navbar-links">
        <li><NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>Dashboard</NavLink></li>
        <li><NavLink to="/my-path" className={({ isActive }) => (isActive ? 'active' : '')}>My Path</NavLink></li>
        <li><NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>Profile</NavLink></li>
        <li><NavLink to="/settings" className={({ isActive }) => (isActive ? 'active' : '')}>Settings</NavLink></li>
        <li><NavLink to="/progress" className={({ isActive }) => (isActive ? 'active' : '')}>Progress</NavLink></li>
      </ul>
      <div className="navbar-actions">
        <button type="button" className="dark-mode-toggle" onClick={toggleDarkMode}>
          {darkMode ? '☀️' : '🌙'}
        </button>
        <span className="nav-user">{user?.name || user?.email}</span>
        <button type="button" className="button secondary" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default UserNavbar;