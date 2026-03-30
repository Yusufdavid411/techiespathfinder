import React from 'react';
import AdminLayout from './AdminLayout';

const AdminDashboard = () => {
  const cards = [
    { title: 'Total Paths', value: 8 },
    { title: 'Resources', value: 26 },
    { title: 'Courses', value: 14 },
    { title: 'Users', value: 1280 },
  ];

  return (
    <AdminLayout>
      <section className="admin-dashboard-overview">
        <h2>Overview</h2>
        <p>Quick insights into your platform performance and content metrics.</p>

        <div className="admin-stat-grid">
          {cards.map((card) => (
            <article key={card.title} className="admin-stat-card">
              <h3>{card.title}</h3>
              <p>{card.value}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="admin-actions">
        <h3>Next Actions</h3>
        <ul>
          <li>Create a new learning path</li>
          <li>Review pending content submissions</li>
          <li>Update resource links</li>
          <li>Check user registration reports</li>
        </ul>
      </section>
    </AdminLayout>
  );
};

export default AdminDashboard;
