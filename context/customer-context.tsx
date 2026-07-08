import React, { createContext, useContext, useEffect, useState } from "react";
import { collection, onSnapshot, addDoc, updateDoc, doc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { db } from "../firebase/firebaseConfig";

// ----------------------
// Type Definitions
// ----------------------
export type Customer = {
  id: string;       // Local display ID (A00001, etc.)
  docId: string;    // Firestore document ID
  name: string;
  phone: string;
  email: string;
  address: string;
  createdAt: string;
};

type CustomerContextType = {
  customers: Customer[];
  addCustomer: (customer: Omit<Customer, "id" | "docId" | "createdAt">) => Promise<string | null>;
  updateCustomer: (
    docId: string,
    updates: Partial<Omit<Customer, "id" | "docId" | "createdAt">>
  ) => Promise<boolean>;
};

// ----------------------
// Context
// ----------------------
const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

// ----------------------
// Provider
// ----------------------
export const CustomerProvider = ({ children }: { children: React.ReactNode }) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const auth = getAuth();

  // 🔹 Listen to Firestore (per-user customers)
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const customersRef = collection(db, "users", user.uid, "customers");
    const unsub = onSnapshot(customersRef, (snapshot) => {
      const list: Customer[] = snapshot.docs.map((d, index) => ({
        id: `A${(index + 1).toString().padStart(5, "0")}`, // local ID
        docId: d.id,
        ...(d.data() as Omit<Customer, "id" | "docId">),
      }));
      setCustomers(list);
    });

    return () => unsub();
  }, [auth.currentUser]);

  // 🔹 Add new customer (Firestore)
  const addCustomer = async (
    newCustomer: Omit<Customer, "id" | "docId" | "createdAt">
  ) => {
    const user = auth.currentUser;
    if (!user) return null;

    const customersRef = collection(db, "users", user.uid, "customers");
    const docRef = await addDoc(customersRef, {
      ...newCustomer,
      createdAt: new Date().toISOString(),
    });

    return docRef.id;
  };

  // 🔹 Update customer
  const updateCustomer = async (
    docId: string,
    updates: Partial<Omit<Customer, "id" | "docId" | "createdAt">>
  ) => {
    const user = auth.currentUser;
    if (!user) return false;

    const docRef = doc(db, "users", user.uid, "customers", docId);
    await updateDoc(docRef, updates);
    return true;
  };

  return (
    <CustomerContext.Provider value={{ customers, addCustomer, updateCustomer }}>
      {children}
    </CustomerContext.Provider>
  );
};

// ----------------------
// Hook
// ----------------------
export const useCustomerContext = () => {
  const context = useContext(CustomerContext);
  if (!context) throw new Error("useCustomerContext must be used within a CustomerProvider");
  return context;
};
