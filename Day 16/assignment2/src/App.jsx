import { useState } from 'react'

import './App.css'
import { useEffect } from 'react';

function IncSub() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);


  useEffect(()=> {
    setHistory(prevHistory => [...prevHistory, count])
  }, [count]);
  const increment = () => setCount(prevCount => prevCount + 1);
  const decrement = () => setCount(prevCount => prevCount - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h1>Counter: {count}</h1>
      <div className="buttons">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>

      <h2>History Table</h2>
      <table border="1" style={{ margin: '20px'}}>
        <thead>
          <tr>
          <th>Index</th>
          <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {history.map ((value, idx) => (
          <tr key ={idx}>
            <td>{idx+1}</td>
            <td>{value}</td>
          </tr>
        ))}
         </tbody>
      </table>
    </div>
  );
}


function App() {
  return(
    <>
  <IncSub/>
  </>
  )
}




  export default App;



