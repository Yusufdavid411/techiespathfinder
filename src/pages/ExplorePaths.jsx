import React from 'react';

const PathCard = ({ title, details }) => (
  <article className="path-card">
    <h3>{title}</h3>
    <p>{details}</p>
  </article>
);

const ExplorePaths = () => (
  <section className="page explore-paths-page">
    <h1>Explore Paths</h1>
    <div className="paths-grid">
      <PathCard title="Frontend Development" details="Focus on HTML, CSS, JavaScript and modern UI frameworks." />
      <PathCard title="Backend Development" details="Learn server-side languages, databases, and API design." />
      <PathCard title="UI/UX Design" details="Master design thinking, user research, and prototyping." />
      <PathCard title="Data Analysis" details="Analyze data sets, visualize insights and build dashboards." />
      <PathCard title="Cybersecurity" details="Secure systems, perform threat analysis and protect assets." />
      <PathCard title="Product Management" details="Define product strategy, roadmap, and coordinate cross-functional teams." />
      <PathCard title="AI" details="Understand machine learning, data pipelines, and AI application deployment." />
    </div>
  </section>
);

export default ExplorePaths;
