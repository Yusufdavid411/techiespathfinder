import React from 'react';

const HowStep = ({ number, title, description }) => (
  <div className="step-card">
    <h3>{number}. {title}</h3>
    <p>{description}</p>
  </div>
);

const HowItWorksSection = ({ steps }) => (
  <section className="home-how-it-works">
    <h2>How It Works</h2>
    <div className="steps-list">
      {steps.map((step) => (
        <HowStep key={step.number} number={step.number} title={step.title} description={step.description} />
      ))}
    </div>
  </section>
);

HowItWorksSection.defaultProps = {
  steps: [
    { number: 1, title: 'Complete an assessment', description: 'Answer questions about your interests, goals, and strengths.' },
    { number: 2, title: 'Review recommendations', description: 'See tailored tech career paths and role clusters.' },
    { number: 3, title: 'Follow a roadmap', description: 'Advance your skills with curated learning milestones.' },
  ],
};

export default HowItWorksSection;
