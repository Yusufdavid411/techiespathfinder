import React from 'react';
import AdminSidebar from './components/AdminSidebar';

const AdminLayout = ({ children }) => (
  <div className="admin-layout">
    <AdminSidebar />
    <div className="admin-main">
      <header className="admin-header">
        <div>
          <h1>Techies Pathfinder Admin</h1>
          <p>Manage paths, resources, users, and content from here.</p>
        </div>
        <button type="button" className="button secondary">Logout</button>
      </header>
      <main className="admin-content">
        {children}
      </main>
    </div>
  </div>
);

export default AdminLayout;
