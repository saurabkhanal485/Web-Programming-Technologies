import { useState } from 'react'
import './App.css'
import ErrorBoundary from './ErrorBoundary';
import Counter from './Counter';

function App() {
  const [count, setCount] =useState(0);



  return (
    <ErrorBoundary >

      <Counter value={count} onClick1 ={ () => setCount(count+1)} onClick2={()=> setCount(count-1) }/>  
        
       
    </ErrorBoundary>

    
  )
}

export default App


return (
  <ErrorBoundary>

  <Counter value={count} onClick1 = { () => setCount (count+1)} onClick2 = {() => setCount(count-1)} ></Counter>

  </ErrorBoundary>
)
