import { create } from 'zustand';

export const useCountStore = create((set) => ({
  count: 1,

  increase: () => set((state) => ({ count: state.count + 1 })),

  decrease: () => set((state) => ({ count: state.count - 1 })),

  // 🎯 미션 정답
  reset: () => set({ count: 0 }),
}));