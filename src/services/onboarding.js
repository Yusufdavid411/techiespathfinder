import { doc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

/**
 * Save onboarding answers to the authenticated user's Firestore doc.
 * @param {string} uid - The logged-in user's UID.
 * @param {{ interests: string[], experienceLevel: string, weeklyAvailability: string, goal: string }} payload
 */
export const saveOnboardingAnswers = async (uid, payload) => {
  if (!uid) throw new Error('Cannot save onboarding without a user ID');

  const userDocRef = doc(db, 'users', uid);

  await updateDoc(userDocRef, {
    onboarding: {
      interests: payload.interests || [],
      experienceLevel: payload.experienceLevel || '',
      weeklyAvailability: payload.weeklyAvailability || '',
      goal: payload.goal || '',
      completedAt: new Date(),
    },
  });
};
