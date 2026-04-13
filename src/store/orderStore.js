import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { orders as initialOrders } from '../data/users';

export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: initialOrders,

      addOrder: (order) => {
        set({
          orders: [order, ...get().orders],
        });
      },

      getOrdersByUser: (userId) => {
        return get().orders.filter((order) => order.userId === userId);
      },

      getOrderById: (orderId) => {
        return get().orders.find((order) => order.id === orderId);
      },
    }),
    {
      name: 'order-storage',
    }
  )
);