import { create } from 'zustand';

export const useCountStore = create((set) => ({
  count: 1,

  // TODO: count를 1 증가시키는 액션을 작성해보세요.
  increase: /* ??? */,

  // TODO: count를 1 감소시키는 액션을 작성해보세요.
  decrease: /* ??? */,

  // 🎯 미션: count를 0으로 초기화하는 reset 액션을 추가해보세요!
}));
