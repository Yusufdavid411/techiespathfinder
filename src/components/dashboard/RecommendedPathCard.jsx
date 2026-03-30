import React from 'react';

const RecommendedPathCard = ({ path, reason }) => (
  <section className="dashboard-card recommended-path-card">
    <h2>Recommended Path</h2>
    <h3>{path.name}</h3>
    <p>{path.description}</p>
    <p><strong>Why this path?</strong> {reason}</p>
    <div>
      <h4>Tools</h4>
      <ul>{path.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      <h4>Resources</h4>
      <ul>{path.resources.map((resource) => <li key={resource}>{resource}</li>)}</ul>
    </div>
  </section>
);

export default RecommendedPathCard;
