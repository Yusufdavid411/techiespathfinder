import React, { useState } from 'react';
import AdminLayout from '../AdminLayout';

const initialResources = [
  {
    id: 1,
    name: 'React Documentation',
    description: 'Official React docs for learning components and hooks.',
    type: 'Documentation',
    url: 'https://reactjs.org/docs',
    category: 'Frontend',
  },
  {
    id: 2,
    name: 'Python for Data Science',
    description: 'Comprehensive guide to Python libraries for data analysis.',
    type: 'Article',
    url: 'https://example.com/python-data',
    category: 'Data Science',
  },
];

const ManageResources = () => {
  const [resources, setResources] = useState(initialResources);
  const [formData, setFormData] = useState({ name: '', description: '', type: '', url: '', category: '' });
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

    const newResource = {
      id: Date.now(),
      ...formData,
    };

    setResources((prev) => [newResource, ...prev]);
    setFormData({ name: '', description: '', type: '', url: '', category: '' });
    setMessage('Resource added successfully (mock).');
  };

  const handleDelete = (id) => {
    setResources((prev) => prev.filter((item) => item.id !== id));
    setMessage('Resource deleted (mock).');
  };

  const handleEdit = (id) => {
    setMessage('Edit action clicked for resource id ' + id + ' (placeholder).');
  };

  return (
    <AdminLayout>
      <section className="manage-resources-page">
        <h2>Manage Resources</h2>

        <form className="manage-resources-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Resource Name
              <input name="name" value={formData.name} onChange={handleChange} required />
            </label>
            <label>
              Description
              <input name="description" value={formData.description} onChange={handleChange} required />
            </label>
            <label>
              Type
              <select name="type" value={formData.type} onChange={handleChange}>
                <option value="">Select Type</option>
                <option value="Article">Article</option>
                <option value="Video">Video</option>
                <option value="Tool">Tool</option>
                <option value="Documentation">Documentation</option>
              </select>
            </label>
            <label>
              URL
              <input name="url" value={formData.url} onChange={handleChange} />
            </label>
            <label>
              Category
              <input name="category" value={formData.category} onChange={handleChange} />
            </label>
          </div>

          <button type="submit" className="button primary">Add Resource</button>
          {message && <p className="status-message">{message}</p>}
        </form>

        <section className="resources-list">
          <h3>Existing Resources</h3>
          <div className="resource-cards">
            {resources.map((resource) => (
              <article key={resource.id} className="resource-card">
                <h4>{resource.name}</h4>
                <p>{resource.description}</p>
                <p><strong>Type:</strong> {resource.type}</p>
                <p><strong>URL:</strong> <a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.url}</a></p>
                <p><strong>Category:</strong> {resource.category}</p>
                <div className="resource-card-buttons">
                  <button type="button" className="button secondary" onClick={() => handleEdit(resource.id)}>
                    Edit
                  </button>
                  <button type="button" className="button danger" onClick={() => handleDelete(resource.id)}>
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

export default ManageResources;