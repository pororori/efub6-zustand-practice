import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home/Home';
import Cart from './components/Cart/Cart';

function App() {
  return (
    <div>
      <nav style={{ padding: '16px', borderBottom: '1px solid #eee', display: 'flex', gap: '16px' }}>
        <Link to="/">🛍️ 상품 목록</Link>
        <Link to="/cart">🛒 장바구니</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
