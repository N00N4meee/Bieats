import React, { createContext, useState, useContext, ReactNode } from "react";
import { CartItem } from "../data/CartContext";
import { useMenu } from "./MenuContext";

export type OrderType = {
  id: string;
  status: "Pending" | "Accepted" | "Rejected";
  items: CartItem[];
  pickupTime: string;
  total: number; 
};

type OrderContextType = {
  orders: OrderType[];
  addOrder: (newOrder: CartItem[], pickupTime: string, total: number) => void;
  updateOrderStatus: (orderId: string, newStatus: "Accepted" | "Rejected") => void;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const { increaseStock } = useMenu(); // untuk kembalikan stok jika order ditolak

  const addOrder = (
    newOrder: CartItem[],
    pickupTime: string,
    total: number
  ) => {
    const newOrderData: OrderType = {
      id: String(orders.length + 1).padStart(4, "0"),
      status: "Pending",
      items: newOrder,
      pickupTime,
      total, // ✅ simpan total harga di sini
    };

    setOrders((prevOrders) => [...prevOrders, newOrderData]);
  };

  const updateOrderStatus = (
    orderId: string,
    newStatus: "Accepted" | "Rejected"
  ) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => {
        // jika status berubah jadi Rejected, kembalikan stok
        if (
          order.id === orderId &&
          order.status !== "Rejected" &&
          newStatus === "Rejected"
        ) {
          order.items.forEach((item) => {
            increaseStock(item.id, item.quantity);
          });
        }

        return order.id === orderId
          ? { ...order, status: newStatus }
          : order;
      })
    );
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
};
