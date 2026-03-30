// Firebase setup for Techies Pathfinder (JavaScript)
// Keep this modular and beginner-friendly

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Firebase project configuration (hardcoded as requested)
const firebaseConfig = {
  apiKey: 'AIzaSyBUEGcg3CGsoMTqZxpv6CDLHvu3sjB0l7w',
  authDomain: 'techies-pathfinder.firebaseapp.com',
  projectId: 'techies-pathfinder',
  storageBucket: 'techies-pathfinder.firebasestorage.app',
  messagingSenderId: '1814481669',
  appId: '1:1814481669:web:46278dfb9a9fb6d2f7056c',
  measurementId: 'G-9QK74YG6VR',
};

// Initialize Firebase app instance
const firebaseApp = initializeApp(firebaseConfig);

// Initialize and export Firebase Authentication
const auth = getAuth(firebaseApp);

// Initialize and export Firestore
const db = getFirestore(firebaseApp);

// Initialize Analytics only in supported browser environments
let analytics = null;

(async () => {
  try {
    if (await isSupported()) {
      analytics = getAnalytics(firebaseApp);
    }
  } catch (error) {
    // Analytics is optional, ignore if unsupported
    console.warn('Analytics not available:', error);
  }
})();

// Export Firebase services for future usage
export { firebaseApp, firebaseConfig, auth, db, analytics };
