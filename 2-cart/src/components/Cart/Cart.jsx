import { Link } from 'react-router-dom';
import CartItem from '../CartItem/CartItem';
import { useCartStore } from '../../store/useCartStore';

function Cart() {
  // TODO: useCartStore에서 cart, clearCart, getQuantity, getTotalPrice를 가져오세요.
  const cart = /* ??? */;
  const clearCart = /* ??? */;
  const Quantity = /* ??? */; // Hint: getQuantity()를 호출한 결과값
  const TotalPrice = /* ??? */; // Hint: getTotalPrice()를 호출한 결과값

  // TODO: clearCart를 호출하는 함수를 작성하세요.
  const clearAllItem = () => {
    /* ??? */
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2>🛒 장바구니</h2>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <p>총 <strong>{Quantity}</strong>개의 상품</p>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <p style={{ margin: 0 }}>총 금액: <strong>{TotalPrice}원</strong></p>
          <button
            onClick={clearAllItem}
            style={{ padding: '8px 16px', backgroundColor: '#ff9800', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            전체 삭제
          </button>
        </div>
      </div>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '60px', color: '#999' }}>
          <p>장바구니가 비어있어요 😢</p>
          <Link to="/">상품 보러가기</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {cart.map((item) => (
            <CartItem key={item.id} data={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
