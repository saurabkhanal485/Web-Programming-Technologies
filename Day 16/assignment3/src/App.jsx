import { useState } from 'react'
import './App.css'

function App() {
  const[inputValue, setInputValue]=useState('');
  const[items , setItems]=useState([]);


  const handleBlur= () =>{
    if(inputValue.trim()!==' '){
      setItems(prevItems=> [...prevItems,inputValue]);
      setInputValue('');
    }
  };


 
  return (
    <>
      <div className="App">

        <h1>Enter Items</h1>
        <input  
        type="text"
        value={inputValue}
        onChange={(e)=>setInputValue(e.target.value)}
        onBlur={handleBlur}
        placeholder="Type and click away"
        />
        <h2>Item List</h2>
        <ol>
       {items.map((items,index)=>(
       <li key={index}> {items}</li>
        ))}
      </ol>
      </div>
      </>
    
  )
}

export default App
