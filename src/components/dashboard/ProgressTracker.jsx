import React from 'react';

const ProgressTracker = ({ completed, total }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="dashboard-card progress-tracker-card">
      <h2>Progress Tracker</h2>
      <div className="tracker-bar">
        <div className="tracker-fill" style={{ width: `${percentage}%` }} />
      </div>
      <p>{completed} of {total} milestones completed ({percentage}%)</p>
    </section>
  );
};

export default ProgressTracker;
