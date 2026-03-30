import React from 'react';

const NextAction = ({ action, onStart }) => (
  <section className="dashboard-card next-action-card">
    <h2>Next Action</h2>
    <p>{action}</p>
    <button className="button primary" type="button" onClick={onStart}>Start Now</button>
  </section>
);

export default NextAction;
