import { useCountStore } from './store';

function App() {
  // TODO: useCountStore에서 count, increase, decrease를 가져와보세요.
  // Hint: useCountStore((state) => state.xxx) 형태로 개별 구독합니다.
  const count = /* ??? */;
  const increase = /* ??? */;
  const decrease = /* ??? */;

  // 🎯 미션: reset도 여기서 가져오세요!
  // const reset = /* ??? */;

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Zustand Counter</h1>
      <h2>{count}</h2>
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        <button onClick={increase}>+1</button>
        <button onClick={decrease}>-1</button>
        {/* 🎯 미션: 초기화 버튼을 추가해보세요! */}
      </div>
    </div>
  );
}

export default App;
