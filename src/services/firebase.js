import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCZzn4D-fVv-MPhXCmfuHMNAZB-4GCiSi8",
  projectId: "teste-59de0",
  storageBucket: "teste-59de0.firebasestorage.app",
  appId: "1:802272095070:android:b1ff21507dbfa96413bdcf", // appId da sua app Android
  messagingSenderId: "802272095070" // project_number do JSON
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);