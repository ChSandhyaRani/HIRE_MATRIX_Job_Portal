import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDXm_lnJc3R36WAB7wCTrj-qbdjfsSyI6g",
  authDomain: "job-4aef7.firebaseapp.com",
  projectId: "job-4aef7",
  storageBucket: "job-4aef7.firebasestorage.app",
  messagingSenderId: "87979659611",
  appId: "1:87979659611:web:cd366f1ca9c43f5d108a7e"
};

// Initialize Firebase only if it's not already initialized
const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);