import React, { createContext, useState, useContext, ReactNode } from "react";
import { useMenu } from "./MenuContext";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: any;
  note?: string;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateCartItem: (id: number, quantity: number) => void;
  updateCartItemNote: (id: number, note: string) => void;
  setCartItemNote: (id: number, note: string) => void;
  getCartItemQuantity: (id: number) => number;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { menuItems } = useMenu();

  const addToCart = (item: CartItem) => {
    const menuItem = menuItems.find((menuItem) => menuItem.id === item.id);
    if (!menuItem) return;

    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id);
      const currentQuantity = existingItem ? existingItem.quantity : 0;

      if (currentQuantity + 1 > menuItem.stock) {
        alert("Stok tidak mencukupi untuk item ini.");
        return prevCart;
      }

      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateCartItem = (id: number, quantity: number) => {
    setCart((prevCart) => {
      if (quantity <= 0) {
        return prevCart.filter((item) => item.id !== id);
      }

      const menuItem = menuItems.find((menuItem) => menuItem.id === id);
      if (menuItem && quantity > menuItem.stock) {
        alert("Jumlah melebihi stok yang tersedia.");
        return prevCart;
      }

      return prevCart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
    });
  };

  const updateCartItemNote = (id: number, note: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, note } : item
      )
    );
  };

  const setCartItemNote = (id: number, note: string) => {
    const menuItem = menuItems.find((m) => m.id === id);
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === id ? { ...item, note } : item
        );
      } else if (menuItem) {
        return [
          ...prevCart,
          {
            id: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            quantity: 0,
            image: menuItem.image,
            note,
          },
        ];
      } else {
        return prevCart;
      }
    });
  };

  const getCartItemQuantity = (id: number) => {
    const item = cart.find((i) => i.id === id);
    return item ? item.quantity : 0;
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateCartItem,
        updateCartItemNote,
        setCartItemNote,
        getCartItemQuantity,
        getTotalPrice,
        getTotalItems,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
