import React from 'react';

const Roadmap = ({ stages }) => (
  <section className="dashboard-card roadmap-card">
    <h2>Step-by-step Roadmap</h2>
    <ol>
      {stages.map((stage) => (
        <li key={stage.title}>
          <h4>{stage.title}</h4>
          <p>{stage.description}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default Roadmap;
