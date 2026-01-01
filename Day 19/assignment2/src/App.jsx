import { useState, useContext } from 'react'
import './App.css'
import { createContext } from 'react';

const UserContext = createContext();

function App() {
  const [user, setUser] = useState ("Saurab");

  return (
    <UserContext.Provider value={user}>
      <h2>{`Hello : ${user}`}</h2>
      <Component2 />
    </UserContext.Provider>
  )
}

function Component2() {
  return (
    <>
    <h2>Component 2!</h2>
    <Component3 />
    </>
  )
}

function Component3(){
  const user = useContext(UserContext);

  return(
    <>
    <h2>{`Hello : ${user} Again!`}</h2>
    </>
  )
}



export default App;


