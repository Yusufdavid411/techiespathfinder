import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { saveOnboardingAnswers } from '../services/onboarding';
import StepHeader from '../components/onboarding/StepHeader';
import StepOption from '../components/onboarding/StepOption';

const interests = ['coding', 'design', 'data', 'business', 'security', 'AI', 'problem solving'];
const levels = ['beginner', 'intermediate', 'advanced'];
const weeklyOptions = ['5 hours', '10 hours', '15 hours', '20+ hours'];
const goals = ['get a job', 'freelance', 'build a startup', 'explore tech', 'improve skills'];

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [experience, setExperience] = useState('');
  const [availability, setAvailability] = useState('');
  const [goal, setGoal] = useState('');

  const toggleInterest = (item) => {
    setSelectedInterests((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const nextStep = () => setStep((p) => Math.min(p + 1, 5));
  const prevStep = () => setStep((p) => Math.max(p - 1, 1));

  const { user, markOnboardingCompleted } = useAuthContext();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const recommendedPath = () => {
    if (selectedInterests.includes('AI') || selectedInterests.includes('data')) return 'AI/Machine Learning Path';
    if (selectedInterests.includes('security')) return 'Cybersecurity Path';
    if (selectedInterests.includes('design')) return 'UI/UX Design Path';
    if (selectedInterests.includes('business')) return 'Product Management Path';
    return 'Full Stack Engineering Path';
  };

  const handleFinish = async () => {
    if (!user?.id) {
      alert('Unable to save onboarding: user not available.');
      return;
    }

    setSaving(true);
    try {
      await saveOnboardingAnswers(user.id, {
        interests: selectedInterests,
        experienceLevel: experience,
        weeklyAvailability: availability,
        goal,
      });
      // mark client-side auth state as complete and navigate to dashboard
      markOnboardingCompleted();
      navigate('/dashboard', { replace: true });
    } catch (error) {
      console.error('Onboarding save failed:', error);
      alert('Could not save onboarding data. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <StepHeader step={step} title="Select your interests" subtitle="Pick all that apply" />
            <div className="options-grid">
              {interests.map((item) => (
                <StepOption
                  key={item}
                  label={item}
                  active={selectedInterests.includes(item)}
                  onClick={() => toggleInterest(item)}
                />
              ))}
            </div>
          </>
        );
      case 2:
        return (
          <>
            <StepHeader step={step} title="Choose your experience level" />
            <div className="options-grid">
              {levels.map((item) => (
                <StepOption
                  key={item}
                  label={item}
                  active={experience === item}
                  onClick={() => setExperience(item)}
                />
              ))}
            </div>
          </>
        );
      case 3:
        return (
          <>
            <StepHeader step={step} title="Weekly availability" subtitle="How much time can you commit?" />
            <div className="options-grid">
              {weeklyOptions.map((item) => (
                <StepOption
                  key={item}
                  label={item}
                  active={availability === item}
                  onClick={() => setAvailability(item)}
                />
              ))}
            </div>
          </>
        );
      case 4:
        return (
          <>
            <StepHeader step={step} title="Primary goal" subtitle="Choose your main outcome" />
            <div className="options-grid">
              {goals.map((item) => (
                <StepOption
                  key={item}
                  label={item}
                  active={goal === item}
                  onClick={() => setGoal(item)}
                />
              ))}
            </div>
          </>
        );
      case 5:
        return (
          <>
            <StepHeader step={step} title="Your summary" subtitle="Preview your choices and path" />
            <div className="summary-card">
              <h3>Interests</h3>
              <p>{selectedInterests.length ? selectedInterests.join(', ') : 'Not selected yet'}</p>
              <h3>Experience</h3>
              <p>{experience || 'Not selected yet'}</p>
              <h3>Availability</h3>
              <p>{availability || 'Not selected yet'}</p>
              <h3>Goal</h3>
              <p>{goal || 'Not selected yet'}</p>
              <h3>Recommended Path</h3>
              <strong>{recommendedPath()}</strong>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="onboarding-page">
      <div className="onboarding-box">
        <p className="progress-text">Progress: Step {step} of 5</p>
        {renderStepContent()}

        <div className="onboarding-actions">
          <button type="button" className="button secondary" onClick={prevStep} disabled={step === 1}>
            Previous
          </button>

          {step < 5 ? (
            <button
              type="button"
              className="button primary"
              onClick={nextStep}
              disabled={
                (step === 1 && selectedInterests.length === 0) ||
                (step === 2 && !experience) ||
                (step === 3 && !availability) ||
                (step === 4 && !goal)
              }
            >
              Next
            </button>
          ) : (
            <button type="button" className="button primary" onClick={handleFinish} disabled={saving}>
              {saving ? 'Saving...' : 'Finish'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
