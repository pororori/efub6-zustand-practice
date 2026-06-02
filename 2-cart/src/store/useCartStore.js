import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export const useCartStore = create(
  persist(
    devtools(
      immer((set, get) => ({
        cart: [],
        addItem: (item) => set((state) => { state.cart.push(item); }),
        removeItem: (id) => set((state) => { state.cart = state.cart.filter((e) => e.id !== id); }),
        clearCart: () => set((state) => { state.cart = []; }),
        getQuantity: () => get().cart.length,
        getTotalPrice: () => {
          const { cart } = get();
          return cart.reduce((acc, cur) => acc + cur.price, 0).toLocaleString();
        },
      })),
      { name: 'cartStore' }
    ),
    { name: 'cart-storage' }
  )
);