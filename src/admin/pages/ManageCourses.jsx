import React, { useState } from 'react';
import AdminLayout from '../AdminLayout';

const initialCourses = [
  {
    id: 1,
    name: 'Full Stack Web Development',
    description: 'Learn to build complete web applications from front to back.',
    platform: 'Coursera',
    instructor: 'John Doe',
    duration: '8 weeks',
    price: 'Free',
    url: 'https://coursera.org/fullstack',
  },
  {
    id: 2,
    name: 'Machine Learning with Python',
    description: 'Introduction to ML algorithms and implementation in Python.',
    platform: 'Udemy',
    instructor: 'Jane Smith',
    duration: '10 hours',
    price: '$99',
    url: 'https://udemy.com/ml-python',
  },
];

const ManageCourses = () => {
  const [courses, setCourses] = useState(initialCourses);
  const [formData, setFormData] = useState({ name: '', description: '', platform: '', instructor: '', duration: '', price: '', url: '' });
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

    const newCourse = {
      id: Date.now(),
      ...formData,
    };

    setCourses((prev) => [newCourse, ...prev]);
    setFormData({ name: '', description: '', platform: '', instructor: '', duration: '', price: '', url: '' });
    setMessage('Course added successfully (mock).');
  };

  const handleDelete = (id) => {
    setCourses((prev) => prev.filter((item) => item.id !== id));
    setMessage('Course deleted (mock).');
  };

  const handleEdit = (id) => {
    setMessage('Edit action clicked for course id ' + id + ' (placeholder).');
  };

  return (
    <AdminLayout>
      <section className="manage-courses-page">
        <h2>Manage Courses</h2>

        <form className="manage-courses-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Course Name
              <input name="name" value={formData.name} onChange={handleChange} required />
            </label>
            <label>
              Description
              <input name="description" value={formData.description} onChange={handleChange} required />
            </label>
            <label>
              Platform
              <select name="platform" value={formData.platform} onChange={handleChange}>
                <option value="">Select Platform</option>
                <option value="Coursera">Coursera</option>
                <option value="Udemy">Udemy</option>
                <option value="edX">edX</option>
                <option value="Pluralsight">Pluralsight</option>
              </select>
            </label>
            <label>
              Instructor
              <input name="instructor" value={formData.instructor} onChange={handleChange} />
            </label>
            <label>
              Duration
              <input name="duration" value={formData.duration} onChange={handleChange} />
            </label>
            <label>
              Price
              <input name="price" value={formData.price} onChange={handleChange} />
            </label>
            <label>
              URL
              <input name="url" value={formData.url} onChange={handleChange} />
            </label>
          </div>

          <button type="submit" className="button primary">Add Course</button>
          {message && <p className="status-message">{message}</p>}
        </form>

        <section className="courses-list">
          <h3>Existing Courses</h3>
          <div className="course-cards">
            {courses.map((course) => (
              <article key={course.id} className="course-card">
                <h4>{course.name}</h4>
                <p>{course.description}</p>
                <p><strong>Platform:</strong> {course.platform}</p>
                <p><strong>Instructor:</strong> {course.instructor}</p>
                <p><strong>Duration:</strong> {course.duration}</p>
                <p><strong>Price:</strong> {course.price}</p>
                <p><strong>URL:</strong> <a href={course.url} target="_blank" rel="noopener noreferrer">{course.url}</a></p>
                <div className="course-card-buttons">
                  <button type="button" className="button secondary" onClick={() => handleEdit(course.id)}>
                    Edit
                  </button>
                  <button type="button" className="button danger" onClick={() => handleDelete(course.id)}>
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

export default ManageCourses;