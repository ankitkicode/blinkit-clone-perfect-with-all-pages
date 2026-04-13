import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      // Actions
      addItem: (product) => {
        const exists = get().items.find(item => item.id === product.id);
        if (!exists) {
          set({
            items: [...get().items, product]
          });
        }
      },
      
      removeItem: (productId) => {
        set({
          items: get().items.filter(item => item.id !== productId)
        });
      },
      
      toggleItem: (product) => {
        const exists = get().items.find(item => item.id === product.id);
        if (exists) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },
      
      clearWishlist: () => {
        set({ items: [] });
      },
      
      // Getters
      isInWishlist: (productId) => {
        return get().items.some(item => item.id === productId);
      },
      
      getWishlistCount: () => {
        return get().items.length;
      }
    }),
    {
      name: 'wishlist-storage'
    }
  )
);