
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // useEffect Hook
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div className="container">
      <div className="card">
        <h1>COUNTERS</h1>

        <h2>Count: {count}</h2>

        <div className="btn-group">
          <button onClick={() => setCount(count + 1)}>Increase</button>

          <button onClick={() => setCount(count - 1)}>Decrease</button>
        </div>
      </div>
    </div>
  );
}

export default App;