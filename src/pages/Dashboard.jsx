import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { fetchUserDoc } from '../services/userService';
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
  const [profile, setProfile] = useState(null);
  const [onboarding, setOnboarding] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [profileError, setProfileError] = useState(null);

  const welcomeName = (profile?.fullName || user?.name || mockUserData.fullName);

  useEffect(() => {
    if (!user?.id) {
      setLoadingProfile(false);
      return;
    }

    const loadProfile = async () => {
      setLoadingProfile(true);
      setProfileError(null);

      try {
        const { profile: userProfile, onboarding: onboardingData } = await fetchUserDoc(user.id);
        setProfile(userProfile);
        setOnboarding(onboardingData);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        setProfileError(error.message || 'Could not load profile');
      } finally {
        setLoadingProfile(false);
      }
    };

    loadProfile();
  }, [user]);

  return (
    <section className="dashboard-page">
      <header className="dashboard-welcome">
        <h1>Welcome back, {welcomeName} 👋</h1>
        <p>Continue your path to becoming a technology professional.</p>
      </header>

      {loadingProfile ? (
        <div className="dashboard-loading">Loading your profile...</div>
      ) : profileError ? (
        <div className="dashboard-error">Error loading profile: {profileError}</div>
      ) : (
        <div className="dashboard-user-info">
          <p><strong>Profile:</strong> {profile?.fullName || 'Unknown'} ({profile?.email || 'No email'})</p>
          <p><strong>Joined:</strong> {profile?.createdAt ? profile.createdAt.toLocaleDateString() : 'N/A'}</p>
          {onboarding ? (
            <div className="onboarding-summary">
              <h3>Your Onboarding Answers</h3>
              <p><strong>Interests:</strong> {onboarding.interests?.join(', ') || 'Not set'}</p>
              <p><strong>Experience Level:</strong> {onboarding.experienceLevel || 'Not set'}</p>
              <p><strong>Weekly Availability:</strong> {onboarding.weeklyAvailability || 'Not set'}</p>
              <p><strong>Goal:</strong> {onboarding.goal || 'Not set'}</p>
            </div>
          ) : (
            <p>No onboarding data saved yet.</p>
          )}
        </div>
      )}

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
