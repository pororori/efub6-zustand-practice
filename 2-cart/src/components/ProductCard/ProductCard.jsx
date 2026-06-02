import { useCartStore } from '../../store/useCartStore';

const ProductCard = ({ data }) => {
  const { id, title, description, price } = data;

  const cart = useCartStore((state) => state.cart);
  const addItem = useCartStore((state) => state.addItem);

  const isAlreadyInCart = cart.filter((e) => e.id === id).length > 0;

  const AddToCart = () => {
    if (isAlreadyInCart) {
      alert('이미 장바구니에 담긴 상품입니다!');
    } else {
      addItem(data);
    }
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