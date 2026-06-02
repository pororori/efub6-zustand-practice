import { useCountStore } from './store';

function App() {
  const count = useCountStore((state) => state.count);
  const increase = useCountStore((state) => state.increase);
  const decrease = useCountStore((state) => state.decrease);
  const reset = useCountStore((state) => state.reset);

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Zustand Counter</h1>
      <h2>{count}</h2>
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        <button onClick={increase}>+1</button>
        <button onClick={decrease}>-1</button>
        <button onClick={reset}>초기화</button>
      </div>
    </div>
  );
}

export default App;