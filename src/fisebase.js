// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider, signOut} from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDFYUw6uAbGlAnQCBbwlCiuRyVTTGwxI8U",
  authDomain: "ejemplofire-5242b.firebaseapp.com",
  projectId: "ejemplofire-5242b",
  storageBucket: "ejemplofire-5242b.firebasestorage.app",
  messagingSenderId: "95965661990",
  appId: "1:95965661990:web:f40e648835f8b9634b8fe7",
  measurementId: "G-2YDXYB6KQY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

//variable para obtener funcionalidad de autenticacion 
const auth = getAuth(app);
const GoogleAuthProvider = new GoogleAuthProvider();
//Conexion de db
const db = getFirestore(app);
//Exportar variebles para consumo del proyecto
export {auth, GoogleAuthProvider, db, signOut};