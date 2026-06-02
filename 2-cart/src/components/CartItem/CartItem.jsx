import { useCartStore } from '../../store/useCartStore';

const CartItem = ({ data }) => {
  const { id, title, description, price } = data;

  // TODO: useCartStore에서 removeItem을 가져오세요.
  const removeItem = /* ??? */;

  // TODO: removeItem에 현재 아이템의 id를 넘겨 호출하는 함수를 작성하세요.
  const removeFromCart = () => {
    /* ??? */
  };

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h4 style={{ margin: '0 0 4px 0' }}>{title}</h4>
        <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{description}</p>
        <p style={{ margin: '4px 0 0 0', fontWeight: 'bold' }}>{price.toLocaleString()}원</p>
      </div>
      <button
        onClick={removeFromCart}
        style={{ padding: '8px 16px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        삭제
      </button>
    </div>
  );
};

export default CartItem;
