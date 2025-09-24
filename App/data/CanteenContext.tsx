import React, { createContext, useContext, useState } from "react";

type Canteen = {
  username: string;
  password: string;
  name: string;
};

type CanteenContextType = {
  canteens: Canteen[];
  loginCanteen: (canteen: Canteen) => void;
  currentCanteen: Canteen | null;
};

const CanteenContext = createContext<CanteenContextType>({
  canteens: [],
  loginCanteen: () => {},
  currentCanteen: null,
});

export const CanteenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [canteens] = useState<Canteen[]>([
    { username: "kantin1", password: "12345", name: "Kantin Utama" },
    { username: "kantin2", password: "12345", name: "Kantin Sehat" },
  ]);

  const [currentCanteen, setCurrentCanteen] = useState<Canteen | null>(null);

  const loginCanteen = (canteen: Canteen) => {
    setCurrentCanteen(canteen);
  };

  return (
    <CanteenContext.Provider value={{ canteens, loginCanteen, currentCanteen }}>
      {children}
    </CanteenContext.Provider>
  );
};

export const useCanteenContext = () => useContext(CanteenContext);
