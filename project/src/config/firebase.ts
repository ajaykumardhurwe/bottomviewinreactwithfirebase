import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAJFU8xVwwTODvF53rYQm7QAuzFWsJu5AM",
  authDomain: "ajayfreelancer-31eb4.firebaseapp.com",
  projectId: "ajayfreelancer-31eb4",
  storageBucket: "ajayfreelancer-31eb4.firebasestorage.app",
  messagingSenderId: "351192431048",
  appId: "1:351192431048:web:53eae89fa3012dbb9be8fd"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
