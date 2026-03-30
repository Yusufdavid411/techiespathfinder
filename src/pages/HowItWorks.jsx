import React from 'react';

const Step = ({ number, title, description }) => (
  <div className="step-card">
    <h3>{number}. {title}</h3>
    <p>{description}</p>
  </div>
);

const HowItWorks = () => (
  <section className="page how-it-works-page">
    <h1>How It Works</h1>
    <div className="steps-list">
      <Step number={1} title="Take the quiz" description="Answer questions about your interests, goals, and strengths." />
      <Step number={2} title="Get recommendations" description="See appropriate tech career paths and role clusters for you." />
      <Step number={3} title="Plan your learning" description="Follow a structured learning plan with skill milestones." />
      <Step number={4} title="Track progress" description="Use tracking tools to mark completion and receive next steps." />
      <Step number={5} title="Land a career" description="Apply your skills with portfolio projects and job preparation help." />
    </div>
  </section>
);

export default HowItWorks;
