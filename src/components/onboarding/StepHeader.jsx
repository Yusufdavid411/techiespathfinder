import React from 'react';

const StepHeader = ({ step, title, subtitle }) => (
  <div className="onboarding-step-header">
    <p className="step-label">Step {step}</p>
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </div>
);

export default StepHeader;
