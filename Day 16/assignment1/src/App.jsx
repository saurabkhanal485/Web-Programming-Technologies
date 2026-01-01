import { useEffect, useState } from 'react'
import './App.css'

function Mycomponent({someProps}){
  const [count, setCount] = useState(0);

  useEffect(()=>{
    console.log("Mounted");
    return () => {
      console.log("Will unmount");
    }
  }, []);


  useEffect(() => {
    console.log("count changed to : " , count)
  }, [count]);


  useEffect(() => {
    console.log("Some props changed to : " , someProps)
  }, [someProps]);


  useEffect(() => {
    console.log("Rendering happened or dependencies changed.") 
  })

  return(
      <div>
      <p> Count : {count}</p>
      <button  onClick={() => setCount(c=> c+1)}> Increment </button>
      </div> 
      )
      
}

function App() {
  const [someProps, setsomeProps] = useState("Initial");

  return (
    <>
    <Mycomponent someProps={someProps}/>
    <button onClick={() => setsomeProps("Updated props.")}>Update Props!</button>
      
    </>
  )
}

export default App
