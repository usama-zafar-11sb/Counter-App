import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);

  const addValue = () => {
    setCounter((prev) => (prev < 100 ? prev + 1 : 100));
  };

  const removeValue = () => {
    setCounter((prev) => (prev > -100 ? prev - 1 : -100));
  };

  const resetValue = () => {
    setCounter(0);
  };

  return (
    <div className="app-container">
      <div className="background-glow"></div>
      
      <div className="card">
        <h1>Counter App</h1>
        <div className="counter-display">
          <span className="counter-number">{counter}</span>
        </div>
        
        <div className="controls">
          <button className="primary" onClick={addValue}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Increment
          </button>
          
          <button onClick={removeValue}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Decrement
          </button>

          <button className="secondary" onClick={resetValue}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
            Reset
          </button>
        </div>

        <p className="footer">Crafted by Usama Zafar</p>
      </div>
    </div>
  );
}

export default App;
