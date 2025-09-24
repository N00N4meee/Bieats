import React, { createContext, useContext, useState } from "react";

type MenuItemType = {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: any;
};

type MenuContextType = {
  menuItems: MenuItemType[];
  updateMenuPrice: (id: number, newPrice: number) => void;
  addMenuItem: (name: string, price: number, stock: number, image: any) => void;
  removeMenuItem: (id: number) => void;
  decreaseStock: (id: number, quantity: number) => void;
  increaseStock: (id: number, quantity: number) => void;
  updateMenuItem: (id: number, name: string, price: number, stock: number) => void;
};

const initialMenuItems: MenuItemType[] = [
  {
    id: 1,
    name: "Bubur Ayam Biasa",
    price: 15000,
    stock: 10,
    image: require("../assets/MenuList/Bubur Ayam.png"),
  },
  {
    id: 2,
    name: "Bubur Ayam Jumbo",
    price: 20000,
    stock: 10,
    image: require("../assets/MenuList/Bubur Ayam.png"),
  },
  {
    id: 3,
    name: "Bubur Ayam Spesial",
    price: 25000,
    stock: 10,
    image: require("../assets/MenuList/Bubur Ayam.png"),
  },
];

const MenuContext = createContext<MenuContextType | null>(null);

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const [menuItems, setMenuItems] = useState<MenuItemType[]>(initialMenuItems);

  const updateMenuPrice = (id: number, newPrice: number) => {
    setMenuItems((prevMenu) =>
      prevMenu.map((item) =>
        item.id === id ? { ...item, price: newPrice } : item
      )
    );
  };

  const updateMenuItem = (
    id: number,
    name: string,
    price: number,
    stock: number
  ) => {
    setMenuItems((prevMenu) =>
      prevMenu.map((item) =>
        item.id === id ? { ...item, name, price, stock } : item
      )
    );
  };

  const addMenuItem = (
    name: string,
    price: number,
    stock: number,
    image: any
  ) => {
    const newItem: MenuItemType = {
      id: menuItems.length > 0 ? menuItems[menuItems.length - 1].id + 1 : 1,
      name,
      price,
      stock,
      image,
    };
    setMenuItems((prevMenu) => [...prevMenu, newItem]);
  };

  const removeMenuItem = (id: number) => {
    setMenuItems((prevMenu) => prevMenu.filter((item) => item.id !== id));
  };

  const decreaseStock = (id: number, quantity: number) => {
    setMenuItems((prevMenu) =>
      prevMenu.map((item) =>
        item.id === id
          ? { ...item, stock: Math.max(item.stock - quantity, 0) }
          : item
      )
    );
  };

  const increaseStock = (id: number, quantity: number) => {
    setMenuItems((prevMenu) =>
      prevMenu.map((item) =>
        item.id === id
          ? { ...item, stock: item.stock + quantity }
          : item
      )
    );
  };

  return (
    <MenuContext.Provider
      value={{
        menuItems,
        updateMenuPrice,
        addMenuItem,
        removeMenuItem,
        decreaseStock,
        updateMenuItem,
        increaseStock, // ✅ dimasukkan ke dalam provider
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = (): MenuContextType => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error("useMenu must be used within a MenuProvider");
  }
  return context;
};
