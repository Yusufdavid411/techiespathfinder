import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Overview', to: '/admin' },
  { label: 'Paths', to: '/admin/paths' },
  { label: 'Resources', to: '/admin/resources' },
  { label: 'Courses', to: '/admin/courses' },
  { label: 'Manage Users', to: '/admin/manage-users' },
  { label: 'Add Content', to: '/admin/add-content' },
];

const AdminSidebar = () => {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <h2>Admin Console</h2>
      </div>
      <nav className="admin-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
