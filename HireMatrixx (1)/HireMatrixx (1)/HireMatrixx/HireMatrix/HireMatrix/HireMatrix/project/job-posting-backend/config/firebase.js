const { initializeApp, getApps } = require('firebase/app');
const { getAuth } = require('firebase/auth');
const { getFirestore } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: "AIzaSyDXm_lnJc3R36WAB7wCTrj-qbdjfsSyI6g",
  authDomain: "job-4aef7.firebaseapp.com",
  projectId: "job-4aef7",
  storageBucket: "job-4aef7.firebasestorage.app",
  messagingSenderId: "87979659611",
  appId: "1:87979659611:web:cd366f1ca9c43f5d108a7e"
};

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

module.exports = { auth, db };
