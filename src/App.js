import React, { useState } from 'react';

function App() {
  const [distance, setDistance] = useState(0); // 走行距離
  const [result, setResult] = useState(null);   // 計算結果

  const calculate = () => {
    // 例：1kmあたり150円という単純計算
    setResult(distance * 150);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>運賃シミュレーター</h1>
      <div style={{ marginBottom: '20px' }}>
        <label>走行距離 (km): </label>
        <input 
          type="number" 
          onChange={(e) => setDistance(e.target.value)} 
          style={{ padding: '5px', width: '80px' }}
        />
      </div>
      <button onClick={calculate} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        計算する
      </button>
      {result !== null && (
        <h2 style={{ color: 'blue' }}>推奨運賃: {result.toLocaleString()} 円</h2>
      )}
    </div>
  );
}

export default App;