"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/hooks/useShopData";

interface SelectedProductContextType {
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
}

const SelectedProductContext = createContext<SelectedProductContextType | undefined>(undefined);

export function SelectedProductProvider({ children }: { children: ReactNode }) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <SelectedProductContext.Provider value={{ selectedProduct, setSelectedProduct }}>
      {children}
    </SelectedProductContext.Provider>
  );
}

export function useSelectedProduct() {
  const context = useContext(SelectedProductContext);
  if (!context) {
    throw new Error("useSelectedProduct must be used within SelectedProductProvider");
  }
  return context;
}
