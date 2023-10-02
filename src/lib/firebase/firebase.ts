// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { getApps, initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBnWM-9Q2seOt9a4JolaR61JTyJ0HzAb_M",
  authDomain: "visa-stories.firebaseapp.com",
  databaseURL: "https://visa-stories-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "visa-stories",
  storageBucket: "visa-stories.appspot.com",
  messagingSenderId: "454041461529",
  appId: "1:454041461529:web:9363e1c56f6cfec7ba9b88",
  measurementId: "G-8GWMLBQB3D"
};
//https://github.com/bjcarlson42/nextjs-with-firebase/tree/main/lib/firebase
//initilize if not
function initFirebase() {
  if (typeof window !== 'undefined' && !getApps().length) {
    initializeApp(firebaseConfig);
  }
}

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

const db = getFirestore(app);

const realDB = getDatabase(app);

export { analytics,db, initFirebase, realDB };

