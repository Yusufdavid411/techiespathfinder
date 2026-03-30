import React from 'react';

const StepOption = ({ label, active, onClick }) => {
  return (
    <button type="button" className={`step-option ${active ? 'active' : ''}`} onClick={onClick}>
      {label}
    </button>
  );
};

export default StepOption;
