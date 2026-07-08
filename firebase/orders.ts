// File: backend/orders.ts
import { DocumentData } from 'firebase/firestore';
// File: backend/orders.ts
import {
  collection,
  addDoc,
  doc,
  setDoc,
  getDoc,
  getFirestore,
  getDocs,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from './firebaseConfig';

export type Order = {
  id: string;
  customerName: string;
  customerId: string;
  code: string;
  item: string;
  date: string;
  payment: 'Paid' | 'Unpaid';
  status: 'Delivered' | 'Not Delivered' | 'Out for delivery' | 'Ready for pickup';
};

export let orders: Order[] = [
  {
    id: '1',
    customerName: 'Lin Lae Phyu',
    customerId: 'A00001',
    code: 'A0000001',
    item: 'WgWe blouse',
    date: 'June 4',
    payment: 'Paid',
    status: 'Delivered',
  },
  {
    id: '2',
    customerName: 'default name',
    customerId: 'A00002',
    code: 'A0000002',
    item: 'Y.ja pant',
    date: 'June 4',
    payment: 'Paid',
    status: 'Delivered',
  },
  {
    id: '3',
    customerName: 'Khin Myat Thu',
    customerId: 'A00003',
    code: 'A0000003',
    item: 'daoxi oneset',
    date: 'June 4',
    payment: 'Paid',
    status: 'Not Delivered',
  },
  {
    id: '4',
    customerName: 'Hsu Myat Thandar',
    customerId: 'A00004',
    code: 'A0000004',
    item: 'the limon dress',
    date: 'June 4',
    payment: 'Unpaid',
    status: 'Out for delivery',
  },
];

export const addOrUpdateOrder = (order: Order) => {
  const index = orders.findIndex(o => o.id === order.id);
  if (index !== -1) {
    orders[index] = order;
  } else {
    orders.push(order);
  }
};

export const saveOrderToFirestore = async (order: Order) => {
  try {
    const orderRef = doc(db, 'orders', order.id);
    const orderSnap = await getDoc(orderRef);

    await setDoc(orderRef, order, { merge: true }); // always set/merge
  } catch (error) {
    console.error('Error saving order:', error);
    throw error;
  }
};

// Reminders
export type Reminder = {
  id: string;
  customerName: string;
  customerId: string;
  item: string;
  note: string;
  date: string;
  status: string; 
};

export const fetchReminders = async (): Promise<Reminder[]> => {
  const snapshot = await getDocs(collection(db, 'reminders'));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reminder));
};
export const addReminder = async (reminder: any) => {
  const docRef = await addDoc(collection(db, 'reminders'), reminder);
  return { ...reminder, id: docRef.id };
};

export const updateReminder = async (id: string, updates: any) => {
  const ref = doc(db, 'reminders', id);
  await updateDoc(ref, updates);
};

export const deleteReminder = async (id: string) => {
  await deleteDoc(doc(db, 'reminders', id));
};