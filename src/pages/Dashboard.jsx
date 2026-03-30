import React from 'react';
import useAuth from '../hooks/useAuth';
import RecommendedPathCard from '../components/dashboard/RecommendedPathCard';
import Roadmap from '../components/dashboard/Roadmap';
import ProgressTracker from '../components/dashboard/ProgressTracker';
import NextAction from '../components/dashboard/NextAction';
import AIGuide from '../components/ai-guide/AIGuide';

const mockUserData = {
  fullName: 'Alex Smith',
  completedMilestones: 7,
  totalMilestones: 12,
  nextAction: 'Finish the “Responsive UI” mini-project in the frontend track.',
};

const mockRecommendation = {
  path: {
    name: 'Frontend Development',
    description: 'Focus on building interactive user interfaces and responsive design.',
    tools: ['VS Code', 'React', 'Figma', 'Chrome DevTools'],
    resources: ['freeCodeCamp', 'Frontend Masters', 'React docs'],
  },
  reason: 'You selected coding and websites in onboarding, and you prefer visual feedback and interaction design.',
  roadmap: [
    { title: 'HTML & CSS foundations', description: 'Master layout, typography, and responsive design.' },
    { title: 'JavaScript basics', description: 'Understanding DOM, events, and async operations.' },
    { title: 'React fundamentals', description: 'Components, state, props, and hooks.' },
    { title: 'Advanced frontend workflow', description: 'Routing, testing, and deployment.' },
  ],
};

const Dashboard = () => {
  const { user } = useAuth();
  const welcomeName = user?.name || mockUserData.fullName;

  return (
    <section className="dashboard-page">
      <header className="dashboard-welcome">
        <h1>Welcome back, {welcomeName} 👋</h1>
        <p>Continue your path to becoming a technology professional.</p>
      </header>

      <div className="dashboard-grid">
        <RecommendedPathCard path={mockRecommendation.path} reason={mockRecommendation.reason} />

        <ProgressTracker
          completed={mockUserData.completedMilestones}
          total={mockUserData.totalMilestones}
        />

        <Roadmap stages={mockRecommendation.roadmap} />

        <NextAction action={mockUserData.nextAction} onStart={() => alert('Next action picked! (mock)')} />
      </div>

      <section className="ai-section">
        <AIGuide />
      </section>

      <section className="learning-stages">
        <h2>Learning Stages</h2>
        <div className="stages-grid">
          <article><h3>Beginner</h3><p>Learn basics with guided exercises and mini-projects.</p></article>
          <article><h3>Intermediate</h3><p>Build real applications and grow core skills.</p></article>
          <article><h3>Advanced</h3><p>Master performance, architecture, and career-readiness.</p></article>
        </div>
      </section>
    </section>
  );
};

export default Dashboard;
