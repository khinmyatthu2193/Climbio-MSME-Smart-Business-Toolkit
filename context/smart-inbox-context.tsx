// context/smart-inbox-context.tsx
import React, { createContext, useContext, useState } from "react";

type Customer = {
  id?: string;
  name?: string;
  address?: string;
  phone?: string;
};

type Product = {
  id?: string;
  name?: string;
  price?: string;
};

type SmartInboxContextType = {
  customer: Customer | null;
  setCustomer: (customer: Customer | null) => void;
  product: Product | null;
  setProduct: (product: Product | null) => void;
};

const SmartInboxContext = createContext<SmartInboxContextType | undefined>(undefined);

export const SmartInboxProvider = ({ children }: { children: React.ReactNode }) => {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [product, setProduct] = useState<Product | null>(null);

  return (
    <SmartInboxContext.Provider value={{ customer, setCustomer, product, setProduct }}>
      {children}
    </SmartInboxContext.Provider>
  );
};

export const useSmartInbox = () => {
  const context = useContext(SmartInboxContext);
  if (!context) {
    throw new Error("useSmartInbox must be used within a SmartInboxProvider");
  }
  return context;
};
