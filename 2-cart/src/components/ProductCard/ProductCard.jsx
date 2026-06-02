import { useCartStore } from '../../store/useCartStore';

const ProductCard = ({ data }) => {
  const { id, title, description, price } = data;

  // TODO: useCartStore에서 cart와 addItem을 가져오세요.
  const cart = /* ??? */;
  const addItem = /* ??? */;

  // 이미 장바구니에 담긴 상품인지 확인
  const isAlreadyInCart = cart.filter((e) => e.id === id).length > 0;

  // TODO: 장바구니에 없으면 addItem 호출, 있으면 alert를 띄워주세요.
  const AddToCart = () => {
    /* ??? */
  };

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px' }}>
      <h3>{title}</h3>
      <p style={{ color: '#666', fontSize: '14px' }}>{description}</p>
      <p style={{ fontWeight: 'bold' }}>{price.toLocaleString()}원</p>
      <button
        onClick={AddToCart}
        style={{
          width: '100%',
          padding: '8px',
          backgroundColor: isAlreadyInCart ? '#ccc' : '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        {isAlreadyInCart ? '✅ 이미 담긴 상품' : '장바구니 담기'}
      </button>
    </div>
  );
};

export default ProductCard;
