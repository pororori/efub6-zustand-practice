import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  cart: [],

  addItem: (item) => set((state) => ({ cart: [...state.cart, item] })),

  removeItem: (id) => set((state) => ({ cart: state.cart.filter((e) => e.id !== id) })),

  clearCart: () => set({ cart: [] }),

  getQuantity: () => get().cart.length,

  getTotalPrice: () => {
    const { cart } = get();
    return cart.reduce((acc, cur) => acc + cur.price, 0).toLocaleString();
  },
}));