import React from 'react';

const TechCategory = ({ title, description }) => (
  <article className="tech-category-card">
    <h3>{title}</h3>
    <p>{description}</p>
  </article>
);

const TechCategoriesSection = ({ categories }) => (
  <section className="tech-categories">
    <h2>Tech Categories</h2>
    <div className="category-grid">
      {categories.map((category) => (
        <TechCategory key={category.title} title={category.title} description={category.description} />
      ))}
    </div>
  </section>
);

TechCategoriesSection.defaultProps = {
  categories: [
    { title: 'Frontend', description: 'Build responsive web interfaces with modern UI frameworks.' },
    { title: 'Backend', description: 'Create scalable backend systems, APIs, and cloud services.' },
    { title: 'UI/UX', description: 'Design user-friendly experiences with research-backed methods.' },
    { title: 'Data', description: 'Analyze data, build dashboards, and support data-driven decisions.' },
    { title: 'Security', description: 'Protect applications and infrastructure from cyber threats.' },
  ],
};

export default TechCategoriesSection;
