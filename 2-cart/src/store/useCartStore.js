import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  cart: [], // 장바구니 상태

  // TODO: 장바구니에 아이템을 추가하는 액션을 작성해보세요.
  // Hint: set((state) => ({ cart: [...state.cart, item] }))
  addItem: /* ??? */,

  // TODO: id를 받아 해당 아이템을 장바구니에서 삭제하는 액션을 작성해보세요.
  // Hint: filter를 사용해 해당 id를 제외한 나머지만 남깁니다.
  removeItem: /* ??? */,

  // TODO: 장바구니를 전체 비우는 액션을 작성해보세요.
  clearCart: /* ??? */,

  // TODO: get 함수를 사용해 장바구니 아이템 개수를 리턴하는 함수를 작성해보세요.
  // Hint: get()으로 현재 스토어 객체를 가져올 수 있습니다.
  getQuantity: /* ??? */,

  // ✅ 완성 제공 - 총 금액 계산
  getTotalPrice: () => {
    const { cart } = get();
    return cart.reduce((acc, cur) => acc + cur.price, 0).toLocaleString();
  },
}));

// ✨ 5단계: 미들웨어 적용하기
// immer, devtools, persist 미들웨어를 순서에 맞게 적용해보세요!
// 미들웨어 적용 순서: immer → devtools → persist
