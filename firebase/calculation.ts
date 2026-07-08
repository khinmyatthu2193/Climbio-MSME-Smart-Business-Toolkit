// // File: backend/calculations.ts

// import {
//     addDoc,
//     collection,
//     deleteDoc,
//     doc,
//     getDocs
// } from 'firebase/firestore';
// import { db } from './firebaseConfig';

// export type Calculation = {
//   id: string;
//   input: string;
//   result: string;
//   time: string;
// };

// const calcCollection = collection(db, 'calculations');

// // Add a new calculation to Firestore
// export const addCalculation = async (calculation: Omit<Calculation, 'id'>): Promise<Calculation> => {
//   try {
//     const docRef = await addDoc(calcCollection, calculation);
//     return { ...calculation, id: docRef.id };
//   } catch (error) {
//     console.error('Error adding calculation:', error);
//     throw error;
//   }
// };

// // Fetch all calculations from Firestore
// export const fetchCalculations = async (): Promise<Calculation[]> => {
//   try {
//     const snapshot = await getDocs(calcCollection);
//     return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Calculation));
//   } catch (error) {
//     console.error('Error fetching calculations:', error);
//     throw error;
//   }
// };

// // Delete a calculation by ID
// export const deleteCalculation = async (id: string): Promise<void> => {
//   try {
//     await deleteDoc(doc(db, 'calculations', id));
//   } catch (error) {
//     console.error('Error deleting calculation:', error);
//     throw error;
//   }
// };


import { getAuth } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs
} from 'firebase/firestore';
import { db } from './firebaseConfig';

// Type for a calculation
export type Calculation = {
  id: string;
  input: string;
  result: string;

};

// Function to get the current logged-in user's UID
const getUserId = (): string | null => {
  const auth = getAuth();
  const user = auth.currentUser;
  return user ? user.uid : null;
};

// Add a new calculation to Firestore
export const addCalculation = async (calculation: Omit<Calculation, 'id'>): Promise<Calculation> => {
  const userId = getUserId();
  if (!userId) {
    throw new Error('User not authenticated');
  }

  // Reference to the user's calculations subcollection
  const calcCollection = collection(db, 'users', userId, 'calculations');

  try {
    const docRef = await addDoc(calcCollection, calculation);
    return { ...calculation, id: docRef.id };
  } catch (error) {
    console.error('Error adding calculation:', error);
    throw error;
  }
};

// Fetch all calculations for the current logged-in user
export const fetchCalculations = async (): Promise<Calculation[]> => {
  const userId = getUserId();
  if (!userId) {
    throw new Error('User not authenticated');
  }

  // Reference to the user's calculations subcollection
  const calcCollection = collection(db, 'users', userId, 'calculations');

  try {
    const snapshot = await getDocs(calcCollection);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Calculation));
  } catch (error) {
    console.error('Error fetching calculations:', error);
    throw error;
  }
};

// Delete a calculation by ID
export const deleteCalculation = async (id: string): Promise<void> => {
  const userId = getUserId();
  if (!userId) {
    throw new Error('User not authenticated');
  }

  // Reference to the specific user's calculation document
  const calcDoc = doc(db, 'users', userId, 'calculations', id);

  try {
    await deleteDoc(calcDoc);
  } catch (error) {
    console.error('Error deleting calculation:', error);
    throw error;
  }
};