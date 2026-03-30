import React, { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { fetchUserDoc } from '../services/userService';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [onboarding, setOnboarding] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', email: '' });

  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.id) return;
      try {
        const { profile: userProfile, onboarding: onboardingData } = await fetchUserDoc(user.id);
        setProfile(userProfile);
        setOnboarding(onboardingData);
        setFormData({ fullName: userProfile?.fullName || '', email: userProfile?.email || '' });
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  const handleEdit = () => {
    setEditing(true);
  };

  const handleSave = () => {
    // Implement save logic here
    setEditing(false);
  };

  const handleCancel = () => {
    setFormData({ fullName: profile?.fullName || '', email: profile?.email || '' });
    setEditing(false);
  };

  if (loading) return <div>Loading profile...</div>;

  return (
    <section className="profile-page">
      <h1>My Profile</h1>
      <div className="profile-card">
        <h2>Personal Information</h2>
        {editing ? (
          <form>
            <label>
              Full Name:
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
            </label>
            <label>
              Email:
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </label>
            <button type="button" onClick={handleSave}>Save</button>
            <button type="button" onClick={handleCancel}>Cancel</button>
          </form>
        ) : (
          <div>
            <p><strong>Full Name:</strong> {profile?.fullName}</p>
            <p><strong>Email:</strong> {profile?.email}</p>
            <p><strong>Joined:</strong> {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'N/A'}</p>
            <button type="button" onClick={handleEdit}>Edit</button>
          </div>
        )}
      </div>
      {onboarding && (
        <div className="profile-card">
          <h2>Onboarding Selections</h2>
          <p><strong>Interests:</strong> {onboarding.interests?.join(', ')}</p>
          <p><strong>Experience Level:</strong> {onboarding.experienceLevel}</p>
          <p><strong>Weekly Availability:</strong> {onboarding.weeklyAvailability}</p>
          <p><strong>Goal:</strong> {onboarding.goal}</p>
        </div>
      )}
    </section>
  );
};

export default Profile;