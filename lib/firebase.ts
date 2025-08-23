import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDdXHt1n84bockjIxr0QzRaCHCh0m39uhk",
  authDomain: "project-1-notes.firebaseapp.com",
  projectId: "project-1-notes",
  storageBucket: "project-1-notes.appspot.com",
  messagingSenderId: "215654469033",
  appId: "1:215654469033:web:30955e620b99d45e8008b8",
  measurementId: "G-EM3BB9SC58"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider()
googleProvider.addScope('email')
googleProvider.addScope('profile')
// No need to set client_id as it's handled by the Firebase config
googleProvider.setCustomParameters({
  prompt: 'select_account'
})
