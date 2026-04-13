import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      appliedCoupon: null,
      
      // Actions
      addItem: (product, quantity = 1) => {
        const existingItem = get().items.find(item => item.id === product.id);
        
        if (existingItem) {
          set({
            items: get().items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          });
        } else {
          set({
            items: [...get().items, { ...product, quantity }]
          });
        }
      },
      
      removeItem: (productId) => {
        set({
          items: get().items.filter(item => item.id !== productId)
        });
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
        } else {
          set({
            items: get().items.map(item =>
              item.id === productId
                ? { ...item, quantity }
                : item
            )
          });
        }
      },
      
      clearCart: () => {
        set({
          items: [],
          appliedCoupon: null
        });
      },
      
      toggleCart: () => {
        set({ isOpen: !get().isOpen });
      },
      
      openCart: () => {
        set({ isOpen: true });
      },
      
      closeCart: () => {
        set({ isOpen: false });
      },
      
      applyCoupon: (coupon) => {
        set({ appliedCoupon: coupon });
      },
      
      removeCoupon: () => {
        set({ appliedCoupon: null });
      },
      
      // Getters
      getCartTotal: () => {
        return get().items.reduce((total, item) => {
          return total + (item.price * item.quantity);
        }, 0);
      },
      
      getCartItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
      
      getDiscountAmount: () => {
        const subtotal = get().getCartTotal();
        const coupon = get().appliedCoupon;
        
        if (!coupon) return 0;
        
        if (subtotal < coupon.minOrder) return 0;
        
        let discount = 0;
        if (coupon.discountType === 'percentage') {
          discount = (subtotal * coupon.discount) / 100;
          if (coupon.maxDiscount && discount > coupon.maxDiscount) {
            discount = coupon.maxDiscount;
          }
        } else if (coupon.discountType === 'fixed') {
          discount = coupon.discount;
        }
        
        return discount;
      },
      
      getDeliveryFee: () => {
        const subtotal = get().getCartTotal();
        const coupon = get().appliedCoupon;
        
        // Free delivery coupon
        if (coupon && coupon.discountType === 'free_delivery' && subtotal >= coupon.minOrder) {
          return 0;
        }
        
        // Free delivery for orders above ₹399
        if (subtotal >= 399) {
          return 0;
        }
        
        return 20;
      },
      
      getPlatformFee: () => {
        return 2;
      },
      
      getFinalTotal: () => {
        const subtotal = get().getCartTotal();
        const discount = get().getDiscountAmount();
        const deliveryFee = get().getDeliveryFee();
        const platformFee = get().getPlatformFee();
        
        return subtotal - discount + deliveryFee + platformFee;
      },
      
      isInCart: (productId) => {
        return get().items.some(item => item.id === productId);
      },
      
      getItemQuantity: (productId) => {
        const item = get().items.find(item => item.id === productId);
        return item ? item.quantity : 0;
      }
    }),
    {
      name: 'cart-storage'
    }
  )
);