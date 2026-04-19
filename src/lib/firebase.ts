
import { initializeApp, getApps, getApp, type FirebaseOptions } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, doc, getDoc } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";
import type { Quiz, Area, Question, Tier, Tip, Submission, UserLead } from '@/lib/types';

// Your web app's Firebase configuration
const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyDDUjHf_eoVhLAgkS-sUp9yGJsHy2JaPvg",
  authDomain: "confident-women-hub.firebaseapp.com",
  databaseURL: "https://confident-women-hub-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "confident-women-hub",
  storageBucket: "confident-women-hub.firebasestorage.app",
  messagingSenderId: "263681369298",
  appId: "1:263681369298:web:651f144ac52292cf80f90b",
  measurementId: "G-TLXLXL21JX"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

// Initialize Analytics if supported
if (typeof window !== 'undefined') {
  isSupported().then(supported => {
    if (supported) {
      getAnalytics(app);
    }
  });
}

// --- Generic Firestore Helpers ---

async function getCollection<T>(collectionName: string, q?: any): Promise<T[]> {
  const querySnapshot = await getDocs(q || collection(db, collectionName));
  return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as T));
}

// --- Data Fetching Functions ---

export async function getQuiz(quizId: string): Promise<Quiz | null> {
  const docRef = doc(db, "quizzes", quizId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() as Quiz : null;
}

export async function getAreas(quizId: string): Promise<Area[]> {
  const q = query(collection(db, "areas"), where("quiz_id", "==", quizId), orderBy("order"));
  return getCollection<Area>("areas", q);
}

export async function getQuestions(quizId: string): Promise<Question[]> {
  const q = query(collection(db, "questions"), where("quiz_id", "==", quizId), orderBy("order"));
  return getCollection<Question>("questions", q);
}

export async function getTiers(quizId: string): Promise<Tier[]> {
  const q = query(collection(db, "tiers"), where("quiz_id", "==", quizId));
  return getCollection<Tier>("tiers", q);
}

export async function getTips(quizId: string): Promise<Tip[]> {
  const q = query(collection(db, "tips"), where("quiz_id", "==", quizId));
  return getCollection<Tip>("tips", q);
}


// --- Data Writing Functions ---

export const saveLead = async (data: UserLead) => {
  try {
    await addDoc(collection(db, "userLeads"), {
      ...data,
      createdAt: new Date(),
    });
  } catch (e) {
    console.error("Error adding document to userLeads: ", e);
    throw e;
  }
};

export const saveSubmission = async (data: Submission) => {
  try {
    await addDoc(collection(db, "quizSubmissions"), data);
  } catch (e) {
    console.error("Error adding document to quizSubmissions: ", e);
    throw e;
  }
};
