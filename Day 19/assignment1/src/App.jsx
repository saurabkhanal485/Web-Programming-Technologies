import { useCallback, useState } from 'react'
import './App.css'

const funcSet =new Set();
function App() {
  
  const [count, setCount] =useState(0);
  const [num, setNum] =useState(0);


  const incCount = useCallback(() => {
    setCount((prevCount) => prevCount + 1);

  }, []);


  const decCount = useCallback ( () => {
      setCount((prevCount) =>  prevCount - 1  );
  }, [])

  const incNum = useCallback( () => {
    setNum((prevNum) => prevNum + 1);
  }, []);


  funcSet.add(incCount);
  funcSet.add(decCount);
  funcSet.add(incNum);
  return (
    <>
      <h2>using call back function</h2>

      <br />
      
      <button onClick = {incCount}>Increase</button>
      <button onClick={decCount}> Decrease</button>
      <button onClick={incNum}> Increase Number</button>

    <br/>

    <h2>Count : {count }</h2>
    <h2>Number: { num}</h2>
    <h2>Function Size:  {funcSet.size }</h2>


    </>
  )
}

export default App;

