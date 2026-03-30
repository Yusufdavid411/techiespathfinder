import React, { useState } from 'react';
import AdminLayout from '../AdminLayout';

const initialPaths = [
  {
    id: 1,
    name: 'Frontend Development',
    description: 'Learn HTML, CSS, JS, and modern frontend frameworks.',
    tools: 'VS Code, React, Tailwind CSS',
    steps: 'Basics, Projects, Advanced UI',
    resources: 'freeCodeCamp, Scrimba, MDN',
  },
  {
    id: 2,
    name: 'Data Analysis',
    description: 'Analyze and visualize data with Python and SQL.',
    tools: 'Python, Pandas, SQL, Tableau',
    steps: 'Data cleaning, visualization, modeling',
    resources: 'Kaggle, Coursera, DataCamp',
  },
];

const ManagePaths = () => {
  const [paths, setPaths] = useState(initialPaths);
  const [formData, setFormData] = useState({ name: '', description: '', tools: '', steps: '', resources: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.description) {
      setMessage('Please fill in name and description.');
      return;
    }

    const newPath = {
      id: Date.now(),
      ...formData,
    };

    setPaths((prev) => [newPath, ...prev]);
    setFormData({ name: '', description: '', tools: '', steps: '', resources: '' });
    setMessage('Path added successfully (mock).');
  };

  const handleDelete = (id) => {
    setPaths((prev) => prev.filter((item) => item.id !== id));
    setMessage('Path deleted (mock).');
  };

  const handleEdit = (id) => {
    setMessage('Edit action clicked for path id ' + id + ' (placeholder).');
  };

  return (
    <AdminLayout>
      <section className="manage-paths-page">
        <h2>Manage Tech Paths</h2>

        <form className="manage-paths-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Path Name
              <input name="name" value={formData.name} onChange={handleChange} required />
            </label>
            <label>
              Description
              <input name="description" value={formData.description} onChange={handleChange} required />
            </label>
            <label>
              Tools
              <input name="tools" value={formData.tools} onChange={handleChange} />
            </label>
            <label>
              Steps
              <input name="steps" value={formData.steps} onChange={handleChange} />
            </label>
            <label>
              Resources
              <input name="resources" value={formData.resources} onChange={handleChange} />
            </label>
          </div>

          <button type="submit" className="button primary">Add Path</button>
          {message && <p className="status-message">{message}</p>}
        </form>

        <section className="paths-list">
          <h3>Existing Paths</h3>
          <div className="path-cards">
            {paths.map((path) => (
              <article key={path.id} className="path-card">
                <h4>{path.name}</h4>
                <p>{path.description}</p>
                <p><strong>Tools:</strong> {path.tools}</p>
                <p><strong>Steps:</strong> {path.steps}</p>
                <p><strong>Resources:</strong> {path.resources}</p>
                <div className="path-card-buttons">
                  <button type="button" className="button secondary" onClick={() => handleEdit(path.id)}>
                    Edit
                  </button>
                  <button type="button" className="button danger" onClick={() => handleDelete(path.id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </AdminLayout>
  );
};

export default ManagePaths;
