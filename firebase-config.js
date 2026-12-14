import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC_fXDRN4OAHIunPCnW5feaPMaPiuRIqok",
  authDomain: "selling-fresh-meat.firebaseapp.com",
  projectId: "selling-fresh-meat",
  storageBucket: "selling-fresh-meat.firebasestorage.app",
  messagingSenderId: "280162112848",
  appId: "1:280162112848:web:7b6ba163b4ac8e794c4855",
  measurementId: "G-X9L2SYPWFL"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export async function logActivity(collectionName, payload) {
  try {
    await addDoc(collection(db, collectionName), {
      ...payload,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    console.error("Firestore log error:", err);
  }
}

export {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
};
