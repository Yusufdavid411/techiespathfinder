import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';

/**
 * Fetch user profile and onboarding answers from Firestore by UID.
 * @param {string} uid
 * @returns {Promise<{profile: object, onboarding: object}>}
 */
export const fetchUserDoc = async (uid) => {
  if (!uid) throw new Error('User ID is required to fetch user document');

  const userDocRef = doc(db, 'users', uid);
  const docSnap = await getDoc(userDocRef);

  if (!docSnap.exists()) {
    return { profile: null, onboarding: null };
  }

  const data = docSnap.data();
  const onboardingData = data.onboarding || null;

  return {
    profile: {
      uid: data.uid || uid,
      fullName: data.fullName || '',
      email: data.email || '',
      createdAt: data.createdAt ? data.createdAt.toDate?.() || data.createdAt : null,
    },
    onboarding: onboardingData,
    onboardingCompleted: Boolean(onboardingData?.completedAt),
  };
};
