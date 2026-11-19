// Import the functions you need from the SDKs you need
import { Platform } from 'react-native';
import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAf_9KnbNcfWuk9tSoLtJQ0o5_zPtDbtFA",
  authDomain: "boulderdash-dfd62.firebaseapp.com",
  projectId: "boulderdash-dfd62",
  storageBucket: "boulderdash-dfd62.firebasestorage.app",
  messagingSenderId: "829392899583",
  appId: "1:829392899583:web:304110594d9da184b9ebca",
  measurementId: "G-J4VDBHJKPC"
};

const app = initializeApp(firebaseConfig);

// getReactNativePersistence only exists in the native build; the web build persists logins by itself
export const auth = Platform.OS === 'web'
  ? getAuth(app)
  : initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
export const db = getFirestore(app);