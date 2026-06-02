import { products } from '../../data/products';
import ProductCard from '../ProductCard/ProductCard';

function Home() {
  return (
    <div style={{ padding: '24px' }}>
      <h2>상품 목록</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {products.map((product) => (
          <ProductCard key={product.id} data={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;
